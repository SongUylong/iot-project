// Takes the robot's sound from the network, smooths it, and gives it to the hidden end of the "Lumen Arcade" microphone.
import AudioToolbox
import CoreAudio
import CryptoKit
import Foundation

enum Dev {
    static func addr(_ s: AudioObjectPropertySelector, _ scope: AudioObjectPropertyScope = kAudioObjectPropertyScopeGlobal) -> AudioObjectPropertyAddress { .init(mSelector: s, mScope: scope, mElement: kAudioObjectPropertyElementMain) }
    static func num<T>(_ o: AudioObjectID, _ s: AudioObjectPropertySelector, _ scope: AudioObjectPropertyScope = kAudioObjectPropertyScopeGlobal, _ start: T) -> T? { var a = addr(s, scope), v = start, n = UInt32(MemoryLayout<T>.size); return AudioObjectGetPropertyData(o, &a, 0, nil, &n, &v) == noErr ? v : nil }
    static func text(_ o: AudioObjectID, _ s: AudioObjectPropertySelector) -> String { var a = addr(s), v: Unmanaged<CFString>?, n = UInt32(MemoryLayout<CFString?>.size); return AudioObjectGetPropertyData(o, &a, 0, nil, &n, &v) == noErr ? (v?.takeRetainedValue() as String? ?? "") : "" }
    static func find(_ uid: String) -> AudioObjectID? { var a = addr(kAudioHardwarePropertyTranslateUIDToDevice), v = AudioObjectID(0), n = UInt32(4), u = uid as CFString; let e = withUnsafeMutablePointer(to: &u) { AudioObjectGetPropertyData(AudioObjectID(kAudioObjectSystemObject), &a, UInt32(MemoryLayout<CFString>.size), $0, &n, &v) }; return e == noErr && v != 0 ? v : nil }
    static var input: AudioObjectID { num(AudioObjectID(kAudioObjectSystemObject), kAudioHardwarePropertyDefaultInputDevice, kAudioObjectPropertyScopeGlobal, AudioObjectID(0)) ?? 0 }
    static func setInput(_ d: AudioObjectID) { var a = addr(kAudioHardwarePropertyDefaultInputDevice), v = d; AudioObjectSetPropertyData(AudioObjectID(kAudioObjectSystemObject), &a, 0, nil, 4, &v) }
    static func watch(_ o: AudioObjectID, _ s: AudioObjectPropertySelector, _ q: DispatchQueue, _ f: @escaping () -> Void) { var a = addr(s); AudioObjectAddPropertyListenerBlock(o, &a, q) { _, _ in f() } }
}

/// Parts of 10 ms arrive over the network, each one twice, so one lost part does no harm. They wait about 40 ms here, so small delays are not heard.
/// The clocks of robot and Mac are never exactly the same: the sound is played a tiny bit faster or slower to keep the waiting line at the same length.
final class Smooth {
    static let part = 480, size = 1 << 16, wish = 1440.0
    private var ring = [Float](repeating: 0, count: size), have = [UInt32](repeating: 0, count: 256), lock = os_unfair_lock(), first: UInt32 = 0, newest: UInt32 = 0, started = false, pos = 0.0, end = 0.0, quiet: Float = 1, last: Float = 0
    private(set) var got = 0, lost = 0, late = 0, holes = 0; private(set) var level: Float = 0; var muted = false
    private var hp1: Float = 0, hp2: Float = 0, gain: Float = 2, env: Float = 0, floor: Float = 0.004, gate: Float = 1
    func clear() { os_unfair_lock_lock(&lock); started = false; got = 0; lost = 0; late = 0; holes = 0; level = 0; os_unfair_lock_unlock(&lock) }
    /// takes away the hum below the voice, makes near and far about the same loud, and turns the room down while nobody speaks
    private func clean(_ x: Float) -> Float { hp1 += 0.0105 * (x - hp1); let a = x - hp1; hp2 += 0.0105 * (a - hp2); let b = a - hp2; let m = abs(b); env += (m > env ? 0.02 : 0.00006) * (m - env); if env > 0.0012 { let want = min(12, 0.16 / env); gain += (want < gain ? 0.0009 : 0.000012) * (want - gain) }; floor += (env < floor ? 0.0004 : 0.0000012) * (env - floor); let open: Float = env > floor * 2.6 ? 1 : env > floor * 1.8 ? 0.6 : 0.22; gate += (open > gate ? 0.004 : 0.00009) * (open - gate); let y = b * gain * gate; return y > 0.7 ? 0.7 + (y - 0.7) / (1 + (y - 0.7) * 4) : y < -0.7 ? -0.7 + (y + 0.7) / (1 - (y + 0.7) * 4) : y }
    func put(_ seq: UInt32, _ d: Data) {
        guard d.count == Smooth.part * 2 else { return }; os_unfair_lock_lock(&lock); defer { os_unfair_lock_unlock(&lock) }
        if !started || Int64(seq) - Int64(newest) > 60 || Int64(newest) - Int64(seq) > 60 { started = true; first = seq; newest = seq; pos = 0; end = 0; have = .init(repeating: .max, count: 256); quiet = 0 }
        if have[Int(seq & 255)] == seq { return }; if seq < newest, Double(seq &- first) * 480 < pos { late += 1; return }; have[Int(seq & 255)] = seq
        let at = Int(seq &- first) * Smooth.part; if seq > newest + 1 { for s in (newest + 1)..<seq { let a = Int(s &- first) * Smooth.part; for i in 0..<Smooth.part { ring[(a + i) & (Smooth.size - 1)] = 0 } } }
        var top: Float = 0; d.withUnsafeBytes { p in let v = p.bindMemory(to: Int16.self); for i in 0..<Smooth.part { let y = clean(Float(Int16(littleEndian: v[i])) / 32768); top = max(top, abs(y)); ring[(at + i) & (Smooth.size - 1)] = y } }; level = max(top, level * 0.85); if seq > newest || got == 0 { newest = seq; end = Double(at + Smooth.part) }; got += 1
    }
    func take(_ out: UnsafeMutablePointer<Float>, _ n: Int) {
        os_unfair_lock_lock(&lock); defer { os_unfair_lock_unlock(&lock) }
        guard started, end - pos > 0 else { for i in 0..<n { last *= 0.97; out[i] = last }; if started, got > 20 { holes += 1; quiet = 0; pos = max(pos, end - Smooth.wish) }; return }
        if quiet == 0, end - pos < Smooth.wish { for i in 0..<n { out[i] = 0 }; return }
        if end - pos > Smooth.wish * 4 { pos = end - Smooth.wish }; let speed = 1 + max(-0.004, min(0.004, (end - pos - Smooth.wish - 480) / Smooth.wish * 0.002))
        for i in 0..<n { if pos + 1 >= end { last *= 0.97; out[i] = last; continue }; let k = Int(pos), f = Float(pos - Double(k)), v = ring[k & (Smooth.size - 1)] * (1 - f) + ring[(k + 1) & (Smooth.size - 1)] * f; quiet = min(1, quiet + 0.004); last = v * quiet; out[i] = last; pos += speed }
        if muted { for i in 0..<n { out[i] += (i / 24) % 2 == 0 ? 0.00006 : -0.00006 } }   // muted is not dead: with pure silence, recorders think the microphone broke and take another one
        let old = newest &- 40; if newest > first + 60, have[Int(old & 255)] != old { lost += 1; have[Int(old & 255)] = old }
    }
}

/// plays into the hidden device
final class Feed {
    private var unit: AudioUnit?; let smooth: Smooth
    init(_ s: Smooth) { smooth = s }
    func start(_ device: AudioObjectID) -> Bool {
        stop(); var d = AudioComponentDescription(componentType: kAudioUnitType_Output, componentSubType: kAudioUnitSubType_HALOutput, componentManufacturer: kAudioUnitManufacturer_Apple, componentFlags: 0, componentFlagsMask: 0); guard let c = AudioComponentFindNext(nil, &d) else { return false }; var u: AudioUnit?; guard AudioComponentInstanceNew(c, &u) == noErr, let u else { return false }
        var dev = device, f = AudioStreamBasicDescription(mSampleRate: 48000, mFormatID: kAudioFormatLinearPCM, mFormatFlags: kAudioFormatFlagIsFloat | kAudioFormatFlagsNativeEndian | kAudioFormatFlagIsPacked, mBytesPerPacket: 4, mFramesPerPacket: 1, mBytesPerFrame: 4, mChannelsPerFrame: 1, mBitsPerChannel: 32, mReserved: 0)
        var cb = AURenderCallbackStruct(inputProc: { me, _, _, _, n, l in guard let l else { return noErr }; let s = Unmanaged<Smooth>.fromOpaque(me).takeUnretainedValue(); if let p = UnsafeMutableAudioBufferListPointer(l)[0].mData?.assumingMemoryBound(to: Float.self) { s.take(p, Int(n)) }; return noErr }, inputProcRefCon: Unmanaged.passUnretained(smooth).toOpaque())
        let ok = AudioUnitSetProperty(u, kAudioOutputUnitProperty_CurrentDevice, kAudioUnitScope_Global, 0, &dev, 4) == noErr && AudioUnitSetProperty(u, kAudioUnitProperty_StreamFormat, kAudioUnitScope_Input, 0, &f, UInt32(MemoryLayout.size(ofValue: f))) == noErr && AudioUnitSetProperty(u, kAudioUnitProperty_SetRenderCallback, kAudioUnitScope_Input, 0, &cb, UInt32(MemoryLayout.size(ofValue: cb))) == noErr && AudioUnitInitialize(u) == noErr && AudioOutputUnitStart(u) == noErr
        if ok { unit = u } else { AudioComponentInstanceDispose(u); note("cannot play into the feed") }; return ok
    }
    func stop() { if let u = unit { AudioOutputUnitStop(u); AudioUnitUninitialize(u); AudioComponentInstanceDispose(u); unit = nil } }
}

/// the sound parts come by UDP: number (4 bytes), flags (1 byte), locked sound, proof (16 bytes). The Mac says hello first, so the robot knows where to send.
final class SoundPort {
    private var fd: Int32 = -1, src: DispatchSourceRead?, q = DispatchQueue(label: "sound", qos: .userInteractive); var key: SymmetricKey?; let smooth: Smooth; private(set) var muted = false
    init(_ s: Smooth) { smooth = s }
    func open(host: String, port: UInt16) -> Bool {
        close(); var h = addrinfo(ai_flags: AI_NUMERICHOST, ai_family: AF_UNSPEC, ai_socktype: SOCK_DGRAM, ai_protocol: 0, ai_addrlen: 0, ai_canonname: nil, ai_addr: nil, ai_next: nil), r: UnsafeMutablePointer<addrinfo>?; guard getaddrinfo(host, String(port), &h, &r) == 0, let r else { return false }; defer { freeaddrinfo(r) }
        fd = socket(r.pointee.ai_family, SOCK_DGRAM, 0); guard fd >= 0, connect(fd, r.pointee.ai_addr, r.pointee.ai_addrlen) == 0 else { close(); return false }; var big: Int32 = 262144; setsockopt(fd, SOL_SOCKET, SO_RCVBUF, &big, 4); fcntl(fd, F_SETFL, O_NONBLOCK)
        let s = DispatchSource.makeReadSource(fileDescriptor: fd, queue: q); s.setEventHandler { [weak self] in self?.read() }; let f = fd; s.setCancelHandler { Darwin.close(f) }; s.resume(); src = s; return true
    }
    func hello(_ word: String) { guard fd >= 0 else { return }; let d = Data(word.utf8); _ = d.withUnsafeBytes { send(fd, $0.baseAddress, d.count, 0) } }
    private func read() {
        var b = [UInt8](repeating: 0, count: 1500); while true { let n = recv(fd, &b, 1500, 0); guard n > 21, let key else { return }; let seq = UInt32(b[0]) | UInt32(b[1]) << 8 | UInt32(b[2]) << 16 | UInt32(b[3]) << 24, d = Data(b[0..<n])
            guard let box = try? AES.GCM.SealedBox(nonce: Lock.nonce(0x4D494330, UInt64(seq)), ciphertext: d[5..<(n - 16)], tag: d[(n - 16)...]), let p = try? AES.GCM.open(box, using: key, authenticating: d[0..<5]) else { continue }; muted = b[4] & 1 == 1; smooth.muted = muted; smooth.put(seq, p) }
    }
    func close() { if let s = src { s.cancel(); src = nil } else if fd >= 0 { Darwin.close(fd) }; fd = -1 }
}
