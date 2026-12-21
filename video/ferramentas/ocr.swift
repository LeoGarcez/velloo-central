// OCR local do macOS (Vision), grátis e sem internet. Compilado pelo decupar.py em ~/.cache/velloo-video/ocr.
//   ocr <imagem> [<imagem> ...]  → JSON: [{ "f": caminho, "itens": [{ "t": texto, "c": confiança, "x","y","w","h" (0–1, y de cima) }] }]
import AppKit
import Foundation
import Vision

var saida: [[String: Any]] = []
for caminho in CommandLine.arguments.dropFirst() {
    guard let img = NSImage(contentsOfFile: caminho),
          let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
        saida.append(["f": caminho, "itens": []])
        continue
    }
    let req = VNRecognizeTextRequest()
    req.recognitionLevel = .accurate
    req.recognitionLanguages = ["pt-BR", "en-US"]
    req.usesLanguageCorrection = true
    let h = VNImageRequestHandler(cgImage: cg, options: [:])
    try? h.perform([req])
    var itens: [[String: Any]] = []
    for o in req.results ?? [] {
        guard let c = o.topCandidates(1).first else { continue }
        let b = o.boundingBox
        itens.append(["t": c.string, "c": c.confidence, "x": b.minX, "y": 1 - b.maxY, "w": b.width, "h": b.height])
    }
    saida.append(["f": caminho, "itens": itens])
}
let dados = try JSONSerialization.data(withJSONObject: saida)
FileHandle.standardOutput.write(dados)
