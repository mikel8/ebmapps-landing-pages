import AppKit
import Foundation

let repo = FileManager.default.currentDirectoryPath
let outDir = repo + "/assets/og"
try? FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)

struct Card { let slug: String; let name: String; let headline: String; let accent: NSColor; let icon: String; let screenshot: String? }

let cards: [Card] = [
  Card(slug: "homepage", name: "EBM Apps", headline: "Less friction. More productivity.", accent: NSColor(calibratedRed: 0.30, green: 0.82, blue: 0.40, alpha: 1), icon: "icons/autoscroll.png", screenshot: nil),
  Card(slug: "autoscroll", name: "AutoScroll", headline: "Scroll smarter. Stay in flow.", accent: NSColor(calibratedRed: 0.45, green: 0.38, blue: 1, alpha: 1), icon: "icons/autoscroll.png", screenshot: "autoscroll/autoscroll-product-demo-horizontal.mp4"),
  Card(slug: "imageresizer", name: "Image Resizer", headline: "Resize a whole batch in one pass.", accent: NSColor(calibratedRed: 0.18, green: 0.78, blue: 0.70, alpha: 1), icon: "icons/imageresizer.png", screenshot: "image-resizer/assets/home.png"),
  Card(slug: "autofill-snippets", name: "AutoFill Snippets", headline: "Stop typing the same things over and over.", accent: NSColor(calibratedRed: 0.98, green: 0.65, blue: 0.25, alpha: 1), icon: "icons/autofill-snippets.png", screenshot: "assets/autofill-snippets-gallery.png"),
  Card(slug: "quiettube", name: "QuietTube", headline: "Less noise. More knowledge.", accent: NSColor(calibratedRed: 0.45, green: 0.65, blue: 0.95, alpha: 1), icon: "icons/quiettube.png", screenshot: "assets/quiettube-live-transcript.png"),
  Card(slug: "video-hook", name: "Video Hook", headline: "Create promotional videos faster.", accent: NSColor(calibratedRed: 0.98, green: 0.36, blue: 0.42, alpha: 1), icon: "icons/video-hook.png", screenshot: "assets/video-hook-gallery.png"),
  Card(slug: "app-store-review-analyzer", name: "App Store Review Analyzer", headline: "Discover what customers really want.", accent: NSColor(calibratedRed: 0.72, green: 0.48, blue: 1, alpha: 1), icon: "icons/app-store-review-analyzer.png", screenshot: "assets/review-analyzer-gallery.png"),
  Card(slug: "lyricshub", name: "LyricsHub", headline: "Find the song. Learn to sing it.", accent: NSColor(calibratedRed: 0.94, green: 0.38, blue: 0.62, alpha: 1), icon: "icons/lyricshub.png", screenshot: "lyricshub/assets/song-search-results.jpg"),
  Card(slug: "image-resizer", name: "Image Resizer for iPhone", headline: "Prepare every image for where it goes.", accent: NSColor(calibratedRed: 0.20, green: 0.72, blue: 0.88, alpha: 1), icon: "image-resizer/assets/app-icon.png", screenshot: "image-resizer/assets/home.png"),
  Card(slug: "blogtobook", name: "BlogToBook", headline: "Turn a blog archive into a book.", accent: NSColor(calibratedRed: 0.96, green: 0.58, blue: 0.28, alpha: 1), icon: "icons/BlogToBook.png", screenshot: "blogtobook/transformation.jpg"),
  Card(slug: "data", name: "EBM Apps Data", headline: "Ready-to-use research data.", accent: NSColor(calibratedRed: 0.20, green: 0.62, blue: 0.75, alpha: 1), icon: "icons/BlogToBook.png", screenshot: nil),
  Card(slug: "clipflowai", name: "ClipFlow AI Studio", headline: "Turn one demo into a ready-to-share clip.", accent: NSColor(calibratedRed: 0.90, green: 0.36, blue: 0.12, alpha: 1), icon: "icons/video-hook.png", screenshot: nil)
]

func image(_ path: String) -> NSImage? { NSImage(contentsOfFile: repo + "/" + path) }
func fit(_ image: NSImage, in rect: NSRect) {
  let scale = min(rect.width / image.size.width, rect.height / image.size.height)
  let size = NSSize(width: image.size.width * scale, height: image.size.height * scale)
  image.draw(in: NSRect(x: rect.midX - size.width/2, y: rect.midY - size.height/2, width: size.width, height: size.height), from: .zero, operation: .sourceOver, fraction: 1)
}
func text(_ value: String, rect: NSRect, font: NSFont, color: NSColor, alignment: NSTextAlignment = .left) {
  let p = NSMutableParagraphStyle(); p.alignment = alignment; p.lineBreakMode = .byWordWrapping
  (value as NSString).draw(in: rect, withAttributes: [.font: font, .foregroundColor: color, .paragraphStyle: p])
}
func png(_ image: NSImage, to path: String) throws {
  guard let tiff = image.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff), let data = rep.representation(using: .png, properties: [:]) else { throw NSError(domain: "OG", code: 1) }
  try data.write(to: URL(fileURLWithPath: path))
}

for card in cards {
  let canvas = NSImage(size: NSSize(width: 1200, height: 630)); canvas.lockFocus()
  NSColor(calibratedRed: 0.055, green: 0.075, blue: 0.14, alpha: 1).setFill(); NSRect(x: 0, y: 0, width: 1200, height: 630).fill()
  card.accent.withAlphaComponent(0.18).setFill(); NSBezierPath(ovalIn: NSRect(x: 730, y: 310, width: 600, height: 600)).fill()
  NSColor(calibratedWhite: 1, alpha: 0.08).setStroke(); let line = NSBezierPath(); line.move(to: NSPoint(x: 72, y: 90)); line.line(to: NSPoint(x: 1128, y: 90)); line.lineWidth = 2; line.stroke()
  text("EBM Apps", rect: NSRect(x: 72, y: 542, width: 260, height: 38), font: .systemFont(ofSize: 26, weight: .bold), color: NSColor(calibratedWhite: 1, alpha: 0.92))
  text(card.name, rect: NSRect(x: 72, y: 448, width: 560, height: 56), font: .systemFont(ofSize: 32, weight: .semibold), color: card.accent)
  text(card.headline, rect: NSRect(x: 72, y: 235, width: 620, height: 190), font: .systemFont(ofSize: card.slug == "app-store-review-analyzer" ? 42 : 50, weight: .bold), color: NSColor.white)
  text("Focused tools for working, learning and creating.", rect: NSRect(x: 76, y: 150, width: 560, height: 34), font: .systemFont(ofSize: 20, weight: .regular), color: NSColor(calibratedWhite: 1, alpha: 0.62))
  if let icon = image(card.icon) { card.accent.withAlphaComponent(0.24).setFill(); NSBezierPath(roundedRect: NSRect(x: 820, y: 350, width: 180, height: 180), xRadius: 38, yRadius: 38).fill(); fit(icon, in: NSRect(x: 842, y: 372, width: 136, height: 136)) }
  if let shotPath = card.screenshot, let shot = image(shotPath) { NSColor(calibratedWhite: 0, alpha: 0.45).setFill(); NSBezierPath(roundedRect: NSRect(x: 748, y: 110, width: 360, height: 190), xRadius: 18, yRadius: 18).fill(); fit(shot, in: NSRect(x: 766, y: 126, width: 324, height: 158)) }
  canvas.unlockFocus(); try png(canvas, to: outDir + "/" + card.slug + ".png")
}

let sheet = NSImage(size: NSSize(width: 1200, height: 630)); sheet.lockFocus()
NSColor(calibratedWhite: 0.04, alpha: 1).setFill(); NSRect(x: 0, y: 0, width: 1200, height: 630).fill()
for (i, card) in cards.enumerated() {
  if let im = image("assets/og/" + card.slug + ".png") { fit(im, in: NSRect(x: CGFloat(i % 4) * 300, y: CGFloat(2 - i / 4) * 210, width: 300, height: 157.5)) }
}
sheet.unlockFocus(); try png(sheet, to: outDir + "/contact-sheet.png")
