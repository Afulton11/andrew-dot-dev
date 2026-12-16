import Foundation
import ImageIO
import Vision

var files = Array(CommandLine.arguments.dropFirst())
var expected: String?
if files.first == "--expect", files.count >= 3 {
    expected = files[1]
    files.removeFirst(2)
}
guard !files.isEmpty else {
    print("Usage: swift decode.swift [--expect URL] image [image ...]")
    exit(1)
}
for file in files {
    let url = URL(fileURLWithPath: file)
    guard
        let source = CGImageSourceCreateWithURL(url as CFURL, nil),
        let image = CGImageSourceCreateImageAtIndex(source, 0, nil)
    else {
        print("Unreadable file \(file)")
        exit(1)
    }
    let request = VNDetectBarcodesRequest()
    request.symbologies = [.qr]
    try VNImageRequestHandler(cgImage: image).perform([request])
    let found = (request.results ?? []).compactMap { $0.payloadStringValue }
    print("\(file): \(found)")
    if found.isEmpty { exit(2) }
    if let expected, found != [expected] { exit(3) }
}
