// Memotong latar foto dengan Vision bawaan macOS (tanpa internet).
// Pakai: potong-latar masuk.jpg keluar.png [masuk2.jpg keluar2.png ...]
//        potong-latar --satu-satu masuk.jpg awalan   -> awalan-1.png, awalan-2.png, ... (tiap benda terpisah)
import Foundation
import Vision
import CoreImage

let ctx = CIContext()
let srgb = CGColorSpace(name: CGColorSpace.sRGB)!

func save(_ buf: CVPixelBuffer, _ path: String) throws {
  try ctx.writePNGRepresentation(of: CIImage(cvPixelBuffer: buf), to: URL(fileURLWithPath: path), format: .RGBA8, colorSpace: srgb)
}

func run(_ src: String) throws -> (VNImageRequestHandler, VNInstanceMaskObservation)? {
  guard let image = CIImage(contentsOf: URL(fileURLWithPath: src)) else { print("gagal baca \(src)"); return nil }
  let handler = VNImageRequestHandler(ciImage: image)
  let req = VNGenerateForegroundInstanceMaskRequest()
  try handler.perform([req])
  guard let obs = req.results?.first else { print("tidak ada objek: \(src)"); return nil }
  return (handler, obs)
}

var args = Array(CommandLine.arguments.dropFirst())
if args.first == "--satu-satu" {
  args.removeFirst()
  var i = 0
  while i + 1 < args.count {
    let src = args[i], prefix = args[i + 1]
    i += 2
    do {
      guard let (handler, obs) = try run(src) else { continue }
      var n = 0
      for inst in obs.allInstances {
        n += 1
        let buf = try obs.generateMaskedImage(ofInstances: IndexSet(integer: inst), from: handler, croppedToInstancesExtent: true)
        try save(buf, "\(prefix)-\(n).png")
      }
      print("ok \(src): \(n)")
    } catch { print("gagal \(src): \(error)") }
  }
} else {
  var i = 0
  while i + 1 < args.count {
    let src = args[i], dst = args[i + 1]
    i += 2
    do {
      guard let (handler, obs) = try run(src) else { continue }
      let buf = try obs.generateMaskedImage(ofInstances: obs.allInstances, from: handler, croppedToInstancesExtent: false)
      try save(buf, dst)
      print("ok \(dst)")
    } catch { print("gagal \(src): \(error)") }
  }
}
