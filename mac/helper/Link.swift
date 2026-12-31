// The locked line to the robot: the same as server/link.py. AES-GCM, every message is numbered.
import CryptoKit
import Foundation
import Network

enum Lock {
    static func key(_ secret: Data, _ use: String, _ a: Data, _ b: Data) -> SymmetricKey {
        let m = HMAC<SHA256>.authenticationCode(for: Data(use.utf8) + a + b, using: SymmetricKey(data: secret)); return SymmetricKey(data: Data(m).prefix(16))
    }
    static func nonce(_ head: UInt32, _ n: UInt64) -> AES.GCM.Nonce {
        var d = Data(); withUnsafeBytes(of: head.bigEndian) { d.append(contentsOf: $0) }; withUnsafeBytes(of: n.bigEndian) { d.append(contentsOf: $0) }; return try! AES.GCM.Nonce(data: d)
    }
}

/// One connection to the robot. Finds it by its name in the home network and calls again by itself when the line breaks.
final class RobotLink {
    private let secret: Data, q: DispatchQueue; private var browser: NWBrowser?, c: NWConnection?, place: NWEndpoint?
    private var inn: SymmetricKey?, out: SymmetricKey?, nin: UInt64 = 0, nout: UInt64 = 0, lastHeard = Date(), tries = 0
    private(set) var up = false; private(set) var micKey: SymmetricKey?; private(set) var host: NWEndpoint.Host?
    var onWords: ([String]) -> Void = { _ in }, onState: (Bool) -> Void = { _ in }
    init(secret: Data, queue: DispatchQueue) { self.secret = secret; q = queue }

    func start() {
        let b = NWBrowser(for: .bonjour(type: "_lumen-arcade._tcp", domain: nil), using: .init()); browser = b
        b.browseResultsChangedHandler = { [weak self] r, _ in guard let self else { return }; self.place = r.first?.endpoint; if self.c == nil, self.place != nil { self.tries = 0; self.call() } }
        b.stateUpdateHandler = { [weak self] s in if case .failed(let e) = s { note("search failed: \(e)"); self?.q.asyncAfter(deadline: .now() + 5) { self?.browser?.cancel(); self?.start() } } else if case .waiting(let e) = s { note("search waits: \(e)") } }
        b.start(queue: q)
    }
    private func call() {
        guard c == nil, let place else { return }
        let o = NWProtocolTCP.Options(); o.noDelay = true; o.enableKeepalive = true; o.keepaliveIdle = 5; o.connectionTimeout = 5; let k = NWConnection(to: place, using: NWParameters(tls: nil, tcp: o)); c = k; nin = 0; nout = 0
        k.stateUpdateHandler = { [weak self] s in guard let self, self.c === k else { return }
            switch s {
            case .ready: if case .hostPort(let h, _)? = k.currentPath?.remoteEndpoint { self.host = h }
                let mine = Data((0..<16).map { _ in UInt8.random(in: 0...255) }); k.send(content: Data("LUMEN1".utf8) + mine, completion: .contentProcessed { _ in })
                self.take(16) { other in self.out = Lock.key(self.secret, "c2s", mine, other); self.inn = Lock.key(self.secret, "s2c", mine, other); self.micKey = Lock.key(self.secret, "mic", mine, other); self.say(["hello", "mac"]); self.lastHeard = Date(); self.next() }
            case .failed, .cancelled: self.lost()
            case .waiting: k.cancel()
            default: break } }
        k.start(queue: q); q.asyncAfter(deadline: .now() + 7) { [weak self] in if let self, self.c === k, !self.up { k.cancel() } }
    }
    private func lost() { c?.stateUpdateHandler = nil; c?.cancel(); c = nil; micKey = nil; if up { up = false; onState(false) }; tries += 1; q.asyncAfter(deadline: .now() + min(20, 1.5 * Double(tries))) { [weak self] in self?.call() } }
    private func take(_ n: Int, _ then: @escaping (Data) -> Void) { let k = c; k?.receive(minimumIncompleteLength: n, maximumLength: n) { [weak self] d, _, end, e in guard let self, self.c === k else { return }; if let d, d.count == n { then(d) } else if end || e != nil || d == nil { self.lost() } } }
    private func next() {
        take(4) { [weak self] head in guard let self else { return }; let n = head.withUnsafeBytes { Int(UInt32(littleEndian: $0.loadUnaligned(as: UInt32.self))) }; guard n >= 1, n <= 65536 else { return self.lost() }
            self.take(n + 16) { d in
                guard let inn = self.inn, let box = try? AES.GCM.SealedBox(nonce: Lock.nonce(0, self.nin), ciphertext: d.prefix(n), tag: d.suffix(16)), let p = try? AES.GCM.open(box, using: inn, authenticating: head) else { note("wrong key or broken message"); return self.lost() }
                self.nin += 1; self.lastHeard = Date(); if !self.up { self.up = true; self.tries = 0; self.onState(true) }; if p.first == 1 { self.onWords(String(decoding: p.dropFirst(), as: UTF8.self).components(separatedBy: "\t")) }; self.next() } }
    }
    func say(_ words: [String]) {
        guard let c, let out else { return }; let d = Data([1]) + Data(words.map { $0.replacingOccurrences(of: "\t", with: " ").replacingOccurrences(of: "\n", with: " ") }.joined(separator: "\t").utf8); var h = Data(); withUnsafeBytes(of: UInt32(d.count).littleEndian) { h.append(contentsOf: $0) }
        guard let s = try? AES.GCM.seal(d, using: out, nonce: Lock.nonce(0, nout), authenticating: h) else { return }; nout += 1; c.send(content: h + s.ciphertext + s.tag, completion: .contentProcessed { _ in })
    }
    /// called every 10 seconds: no life sign for 35 seconds means the line is dead
    func beat() { if up { if Date().timeIntervalSince(lastHeard) > 35 { note("robot is silent"); c?.cancel(); lost() } else { say(["ping"]) } } else if c == nil { call() } }
}
