import Cocoa

struct Usage {
    let cpu: Double
    let memory: Double

    init(_ pid: pid_t) {
        var info = rusage_info_v4()
        let status = withUnsafeMutablePointer(to: &info) {
            $0.withMemoryRebound(to: rusage_info_t?.self, capacity: 1) {
                proc_pid_rusage(pid, RUSAGE_INFO_V4, $0)
            }
        }
        guard status == 0 else { fatalError("Cannot read process \(pid)") }
        var scale = mach_timebase_info_data_t()
        mach_timebase_info(&scale)
        cpu = Double(info.ri_user_time + info.ri_system_time) * Double(scale.numer)
            / Double(scale.denom) / 1e9
        memory = Double(info.ri_phys_footprint) / 1048576
    }
}

struct App {
    let pid: pid_t
    let name: String
    let modifier: CGKeyCode
    let flag: CGEventFlags

    init(_ name: String, _ modifier: CGKeyCode, _ flag: CGEventFlags) {
        let path = "/Applications/\(name).app"
        guard let app = NSWorkspace.shared.runningApplications.first(where: {
            $0.bundleURL?.path == path
        }) else { fatalError("Start \(path) first.") }
        self.name = name
        self.modifier = modifier
        self.flag = flag
        pid = app.processIdentifier
        let du = Process()
        du.executableURL = URL(fileURLWithPath: "/usr/bin/du")
        du.arguments = ["-sk", path]
        do { try du.run() } catch { fatalError(error.localizedDescription) }
        du.waitUntilExit()
    }

    func panels() -> [Int: CGRect] {
        var result = [Int: CGRect]()
        let rows = CGWindowListCopyWindowInfo(.optionOnScreenOnly, 0) as? [NSDictionary]
        for row in rows ?? [] {
            guard row[kCGWindowOwnerPID] as? pid_t == pid,
                  let id = row[kCGWindowNumber] as? Int,
                  let bounds = row[kCGWindowBounds] as? NSDictionary,
                  let frame = CGRect(dictionaryRepresentation: bounds),
                  frame.width > 100, frame.height > 100 else { continue }
            result[id] = frame
        }
        return result
    }

    func trial() -> (first: Double, last: Double, peak: Double)? {
        let existing = panels()
        let source = CGEventSource(stateID: .combinedSessionState)
        func send(_ key: CGKeyCode, _ down: Bool) {
            let event = CGEvent(keyboardEventSource: source, virtualKey: key, keyDown: down)
            event?.flags = key == modifier && !down ? [] : flag
            event?.post(tap: .cgSessionEventTap)
        }
        guard CGEventSource.flagsState(.combinedSessionState)
            .intersection([.maskAlternate, .maskShift, .maskControl, .maskCommand]).isEmpty else {
            return nil
        }
        send(modifier, true)
        var opened = false
        defer {
            if opened {
                send(53, true)
                send(53, false)
                usleep(80000)
            }
            send(modifier, false)
            usleep(320000)
        }
        usleep(30000)
        guard CGEventSource.flagsState(.combinedSessionState).contains(flag) else { return nil }
        let start = CACurrentMediaTime()
        send(48, true)
        usleep(15000)
        send(48, false)
        var first: Double?
        var last = 0.0
        var peak = 0.0
        var previous = [Int: CGRect]()
        while CACurrentMediaTime() - start < 0.7 {
            let current = autoreleasepool { panels().filter { existing[$0.key] == nil } }
            let elapsed = (CACurrentMediaTime() - start) * 1000
            if current != previous {
                if current.isEmpty { return nil }
                opened = true
                first = first ?? elapsed
                last = elapsed
                previous = current
            }
            peak = max(peak, Usage(pid).memory)
            usleep(4000)
        }
        guard let first else { return nil }
        return (first, last, peak)
    }
}

guard CGPreflightPostEventAccess() else { fatalError("Enable Accessibility for this terminal.") }
print("Allocated KiB")
let names = CommandLine.arguments.dropFirst()
let shortcuts: [(name: String, modifier: CGKeyCode, flag: CGEventFlags)] = [
    ("BloodTab", 58, .maskAlternate),
    ("DockDoor", 55, .maskCommand),
    ("AltTab", 59, .maskControl),
]
let apps = shortcuts.filter { names.isEmpty || names.contains($0.name) }
    .map { App($0.name, $0.modifier, $0.flag) }
print("Do not use the keyboard or mouse during the run.")
let idle = apps.map { Usage($0.pid) }
let start = CACurrentMediaTime()
sleep(5)
for (app, initial) in zip(apps, idle) {
    let end = Usage(app.pid)
    print(app.name, app.pid, String(format: "idle %.2f%%, %.1f MiB",
        100 * (end.cpu - initial.cpu) / (CACurrentMediaTime() - start), end.memory))
}
for app in apps {
    var warm = app.trial()
    for _ in 1...3 where warm == nil { warm = app.trial() }
    guard let warm else {
        print(app.name, "No stable panel. Check the shortcut and keep the mouse still.")
        continue
    }
    print(app.name, "warm-up ms", Int(warm.first))
    var times = [Double]()
    var costs = [Double]()
    var peak = 0.0
    for run in 1...10 {
        let before = Usage(app.pid)
        guard let sample = app.trial() else {
            print(app.name, run, "miss")
            continue
        }
        let after = Usage(app.pid)
        times.append(sample.first)
        costs.append((after.cpu - before.cpu) * 1000)
        peak = max(peak, sample.peak)
        print(app.name, run, String(format:
            "first %.1f ms, last frame change %.1f ms, peak %.1f MiB, CPU %.1f ms",
            sample.first, sample.last, sample.peak, (after.cpu - before.cpu) * 1000))
    }
    if !times.isEmpty {
        func median(_ values: [Double]) -> Double {
            let sorted = values.sorted()
            return (sorted[(sorted.count - 1) / 2] + sorted[sorted.count / 2]) / 2
        }
        print(app.name, times.count, "of 10", String(format:
            "median first %.1f ms, median CPU %.1f ms, peak %.1f MiB",
            median(times), median(costs), peak))
    }
}
