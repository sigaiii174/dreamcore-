import AppKit
if let url = Bundle.main.url(forResource: "Still Hour", withExtension: "html") {
    NSWorkspace.shared.open(url)
}
