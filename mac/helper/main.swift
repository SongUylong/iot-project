// Lumen Arcade Link: connects the desk robot with this Mac. Its microphone, its knob, and the list of your agents. Runs in the background, does nothing while nothing happens.
// Settings: ~/.secrets/lumen-arcade.json {"mac_key": hex}. What it knows: ~/Library/Caches/lumen-arcade/state.json, and the note com.lumen.arcade.changed after every change.
// From a script: notifyutil -p com.lumen.arcade.mute | com.lumen.arcade.auto (use the robot when the lid is closed: on or off)
import AppKit
import CoreAudio
import Foundation
import IOKit
import notify

let started = Date()
func note(_ s: String) { let f = DateFormatter(); f.dateFormat = "HH:mm:ss"; print(f.string(from: Date()), s); fflush(stdout) }
func ascii(_ s: String, _ n: Int) -> String { let t = (s.applyingTransform(.toLatin, reverse: false) ?? s).applyingTransform(.stripDiacritics, reverse: false) ?? s; let m: [Character: String] = ["\u{2019}": "'", "\u{2018}": "'", "\u{201C}": "\"", "\u{201D}": "\"", "\u{2013}": "-", "\u{2014}": "-", "\u{00B7}": "-", "\u{2026}": "..."]; return String(t.map { m[$0] ?? ($0.isASCII && !$0.isNewline ? String($0) : "") }.joined().prefix(n)) }

final class Helper {
    let q = DispatchQueue(label: "lumen.arcade"), link: RobotLink, smooth = Smooth(); lazy var feed = Feed(smooth); lazy var port = SoundPort(smooth)
    let defaults = UserDefaults.standard; var mic: AudioObjectID?, feedDev: AudioObjectID?, wanted = false, on = false, muted = false, before = "", timers: [DispatchSourceTimer] = [], offAt: DispatchWorkItem?, token = "", udp: UInt16 = 4244, robotRate = ""
    var states: [String: String] = [:], known = false, lastList = "", watchers: [DispatchSourceFileSystemObject] = [], listSoon = false, tokens: [Int32] = [], lidPort: IONotificationPortRef?, lidNote: io_object_t = 0
    var auto: Bool { get { defaults.object(forKey: "auto") as? Bool ?? true } set { defaults.set(newValue, forKey: "auto") } }
    init(secret: Data) { link = RobotLink(secret: secret, queue: q) }

    func run() {
        link.onState = { [weak self] up in guard let self else { return }; note(up ? "robot connected" : "robot left"); if up { self.lastList = ""; self.agents(); self.mic_(); self.setup() } else { self.token = ""; self.micOff(); self.q.asyncAfter(deadline: .now() + 25) { [weak self] in if let self, !self.link.up { self.setup(); self.publish() } } /* a short break or a restart changes nothing */ }; self.publish() }
        link.onWords = { [weak self] w in self?.heard(w) }
        q.async { [self] in devices(); Dev.watch(AudioObjectID(kAudioObjectSystemObject), kAudioHardwarePropertyDevices, q) { [weak self] in self?.devices() }; Dev.watch(AudioObjectID(kAudioObjectSystemObject), kAudioHardwarePropertyDefaultOutputDevice, q) { [weak self] in self?.sayVolume() }; lid(); folders(); link.start(); publish() }
        every(10) { [weak self] in self?.link.beat() }; every(45) { [weak self] in guard let self, self.link.up, self.states.values.contains("working") else { return }; self.agents() }
        for (n, f) in [("mute", { [weak self] in guard let self else { return }; self.link.say(["mute", self.muted ? "0" : "1"]) }), ("auto", { [weak self] in guard let self else { return }; self.auto.toggle(); self.setup(); self.publish() })] as [(String, () -> Void)] { var t: Int32 = 0; notify_register_dispatch("com.lumen.arcade." + n, &t, q) { _ in f() }; tokens.append(t) }
    }
    func every(_ s: Double, _ f: @escaping () -> Void) { let t = DispatchSource.makeTimerSource(queue: q); t.schedule(deadline: .now() + s, repeating: s, leeway: .seconds(2)); t.setEventHandler(handler: f); t.resume(); timers.append(t) }

    // ---------- the microphone
    func devices() {
        let m = Dev.find("LumenArcade_Mic"), f = Dev.find("LumenArcade_Feed"); guard m != mic || f != feedDev else { return }; mic = m; feedDev = f; note(m == nil ? "microphone device is not installed" : "microphone device is there")
        if let m { Dev.watch(m, kAudioDevicePropertyDeviceIsRunningSomewhere, q) { [weak self] in self?.mic_() } }; mic_(); setup(); publish()
    }
    /// an app opened or closed the microphone
    func mic_() {
        let use = mic.map { Dev.num($0, kAudioDevicePropertyDeviceIsRunningSomewhere, kAudioObjectPropertyScopeGlobal, UInt32(0)) ?? 0 } ?? 0 != 0; if use != wanted { wanted = use; note(use ? "an app uses the microphone" : "no app uses the microphone") }
        offAt?.cancel(); if use { micOn() } else if on { let w = DispatchWorkItem { [weak self] in self?.micOff() }; offAt = w; q.asyncAfter(deadline: .now() + 1.5, execute: w) }
    }
    func micOn() {
        guard link.up, !on, !token.isEmpty, let f = feedDev, let h = link.host, let k = link.micKey else { return }; smooth.clear(); port.key = k; var name = "\(h)"; if case .ipv4 = h { name = name.components(separatedBy: "%")[0] }; guard port.open(host: name, port: udp) else { note("cannot open the sound port"); return }
        guard feed.start(f) else { port.close(); return }; on = true; port.hello("LUMENMIC" + token); link.say(["mic", "1"]); for i in 1...4 { q.asyncAfter(deadline: .now() + 0.15 * Double(i)) { [weak self] in guard let self, self.on, self.smooth.got == 0 else { return }; self.port.hello("LUMENMIC" + self.token) } }; keep(); publish()
    }
    func keep() { q.asyncAfter(deadline: .now() + 5) { [weak self] in guard let self, self.on else { return }; self.port.hello("LUMENMIC" + self.token); self.keep() } }
    func micOff() { guard on else { return }; on = false; link.say(["mic", "0"]); feed.stop(); note("sound: \(smooth.got) parts, \(smooth.lost) lost, \(smooth.late) late, \(smooth.holes) holes"); port.close(); muted = false; publish() }

    // ---------- lid closed: the Mac takes the robot as its microphone. Lid open: back to the one before
    static var lidClosed: Bool { let r = IOServiceGetMatchingService(kIOMainPortDefault, IOServiceMatching("IOPMrootDomain")); guard r != 0 else { return false }; defer { IOObjectRelease(r) }; return IORegistryEntryCreateCFProperty(r, "AppleClamshellState" as CFString, kCFAllocatorDefault, 0)?.takeRetainedValue() as? Bool ?? false }
    func lid() {
        let r = IOServiceGetMatchingService(kIOMainPortDefault, IOServiceMatching("IOPMrootDomain")); guard r != 0, let p = IONotificationPortCreate(kIOMainPortDefault) else { return }; IONotificationPortSetDispatchQueue(p, q); lidPort = p
        IOServiceAddInterestNotification(p, r, kIOGeneralInterest, { me, _, _, _ in guard let me else { return }; let h = Unmanaged<Helper>.fromOpaque(me).takeUnretainedValue(); h.setupSoon() }, Unmanaged.passUnretained(self).toOpaque(), &lidNote); IOObjectRelease(r)
        Dev.watch(AudioObjectID(kAudioObjectSystemObject), kAudioHardwarePropertyDefaultInputDevice, q) { [weak self] in self?.setupSoon() }
    }
    var soon = false; func setupSoon() { guard !soon else { return }; soon = true; q.asyncAfter(deadline: .now() + 0.8) { [weak self] in self?.soon = false; self?.setup() } }
    func setup() {
        guard let mic else { return }; let cur = Dev.input, kind = Dev.num(cur, kAudioDevicePropertyTransportType, kAudioObjectPropertyScopeGlobal, UInt32(0)) ?? 0, ours = cur == mic
        if auto, link.up, Helper.lidClosed { if !ours, cur == 0 || [kAudioDeviceTransportTypeBuiltIn, kAudioDeviceTransportTypeVirtual, kAudioDeviceTransportTypeAggregate, 0].contains(kind) { before = cur == 0 ? "" : Dev.text(cur, kAudioDevicePropertyDeviceUID); Dev.setInput(mic); note("lid closed: the robot is the microphone") } }
        else if ours, !before.isEmpty || !link.up { if let b = Dev.find(before.isEmpty ? "BuiltInMicrophoneDevice" : before) { Dev.setInput(b); note("back to the microphone before") }; before = "" }
    }

    // ---------- the knob
    func volume() -> Int? { let s = NSAppleScript(source: "output volume of (get volume settings)")?.executeAndReturnError(nil); guard let s, s.descriptorType != typeType else { return nil }; return Int(s.int32Value) }
    func sayVolume() { guard link.up else { return }; DispatchQueue.main.async { let v = self.volume(); self.q.async { self.link.say(["vol", v.map(String.init) ?? "none"]) } } }
    func turn(_ n: Int) { DispatchQueue.main.async { guard let v = self.volume() else { self.q.async { self.link.say(["vol", "none"]) }; return }; let w = max(0, min(100, v + n * 4)); NSAppleScript(source: "set volume output volume \(w)")?.executeAndReturnError(nil); self.q.async { self.link.say(["vol", String(w)]) } } }
    /// the same as the play key of a keyboard
    func play() { DispatchQueue.main.async { for down in [true, false] { let e = NSEvent.otherEvent(with: .systemDefined, location: .zero, modifierFlags: .init(rawValue: down ? 0xA00 : 0xB00), timestamp: 0, windowNumber: 0, context: nil, subtype: 8, data1: 16 << 16 | (down ? 0xA : 0xB) << 8, data2: -1); e?.cgEvent?.post(tap: .cghidEventTap) } }; if !CGPreflightPostEventAccess() { note("not allowed to press the play key"); link.say(["play", "no"]); CGRequestPostEventAccess() } }

    func heard(_ w: [String]) {
        switch w[0] {
        case "sound" where w.count > 2: udp = UInt16(w[1]) ?? 4244; token = w[2]; mic_(); sayVolume()
        case "knob" where w.count > 1: turn(Int(w[1]) ?? 0)
        case "play": play()
        case "muted" where w.count > 1: muted = w[1] == "1"; publish()
        case "list": lastList = ""; agents()
        case "panel": notify_post("com.eric.notchdock.agents")
        default: break }
    }

    // ---------- the agents, the same list as in the Lumen bar
    func folders() {
        for p in ["/.agent-progress/sessions", "/.claude/sessions"] { let fd = open(NSHomeDirectory() + p, O_EVTONLY); guard fd >= 0 else { continue }; let s = DispatchSource.makeFileSystemObjectSource(fileDescriptor: fd, eventMask: .write, queue: q); s.setEventHandler { [weak self] in guard let self, !self.listSoon, self.link.up else { return }; self.listSoon = true; self.q.asyncAfter(deadline: .now() + 0.8) { self.listSoon = false; self.agents() } }; s.setCancelHandler { close(fd) }; s.resume(); watchers.append(s) }
    }
    func agents() { notify_post("com.eric.notchdock.agents.dump"); q.asyncAfter(deadline: .now() + 0.35) { [weak self] in self?.list() } }
    func list() {
        guard link.up, let d = try? Data(contentsOf: URL(fileURLWithPath: NSHomeDirectory() + "/.agent-progress/panel.json")), let j = try? JSONSerialization.jsonObject(with: d) as? [String: Any], let rows = j["rows"] as? [[String: Any]] else { return }
        let r = rows.filter { !($0["child"] as? Bool ?? false) }.map { [($0["state"] as? String ?? "").lowercased(), ascii($0["title"] as? String ?? "", 60), ascii($0["who"] as? String ?? "", 12), ascii($0["time"] as? String ?? "", 60)] }, rank = ["needs you": 0, "stuck": 1, "failed": 2, "working": 3, "waiting": 4, "queued": 5]
        let s = Array(r.sorted { (rank[$0[0]] ?? 9) < (rank[$1[0]] ?? 9) }.prefix(8)), text = s.map { $0.joined(separator: "\t") }.joined(separator: "\n"); if text != lastList { lastList = text; link.say(["agents", String(s.count)] + s.flatMap { $0 }) }
        var now: [String: String] = [:]; for x in r { now[x[2] + "|" + x[1]] = x[0] }
        if known { for x in r { let k = x[2] + "|" + x[1], old = states[k]; guard old != x[0] else { continue }; if ["needs you", "stuck", "failed"].contains(x[0]) { link.say(["alert", x[0], x[1], x[2]]) } else if old == "working", !["waiting", "queued", "quiet"].contains(x[0]) { link.say(["alert", "done", x[1], x[2]]) } } }; states = now; known = true
    }
    func publish() {
        let dir = NSHomeDirectory() + "/Library/Caches/lumen-arcade"; try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true); let s: [String: Any] = ["connected": link.up, "keys": CGPreflightPostEventAccess(), "installed": mic != nil, "mic": on, "muted": muted, "auto": auto, "lid": Helper.lidClosed, "input": mic != nil && Dev.input == mic!, "time": Date().timeIntervalSince1970]
        if let d = try? JSONSerialization.data(withJSONObject: s, options: .sortedKeys) { try? d.write(to: URL(fileURLWithPath: dir + "/state.json"), options: .atomic) }; notify_post("com.lumen.arcade.changed")
    }
}
guard let d = try? Data(contentsOf: URL(fileURLWithPath: NSHomeDirectory() + "/.secrets/lumen-arcade.json")), let j = try? JSONSerialization.jsonObject(with: d) as? [String: String], let hex = j["mac_key"], hex.count == 64 else { note("no key in ~/.secrets/lumen-arcade.json"); exit(1) }
var bytes = Data(); var i = hex.startIndex; while i < hex.endIndex { let n = hex.index(i, offsetBy: 2); bytes.append(UInt8(hex[i..<n], radix: 16) ?? 0); i = n }
let app = NSApplication.shared; app.setActivationPolicy(.accessory); let helper = Helper(secret: bytes); note("started"); helper.run(); signal(SIGTERM, SIG_IGN); let stop = DispatchSource.makeSignalSource(signal: SIGTERM, queue: .main); stop.setEventHandler { helper.q.sync { helper.micOff(); helper.auto = helper.auto; if helper.mic != nil, Dev.input == helper.mic!, let b = Dev.find(helper.before.isEmpty ? "BuiltInMicrophoneDevice" : helper.before) { Dev.setInput(b) } }; exit(0) }; stop.resume(); app.run()
