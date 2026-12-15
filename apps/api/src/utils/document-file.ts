import type { FormatDocument } from "shared";

/** Format reconnu d'après le contenu du fichier, jamais d'après son nom. */
export type DetectedFile = {
  format: FormatDocument;
  extension: "pdf" | "docx" | "pptx" | "jpg" | "png";
  contentType: string;
};

export const CONTENT_TYPES: Record<DetectedFile["extension"], string> = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  jpg: "image/jpeg",
  png: "image/png",
};

function startsWith(buffer: Buffer, signature: number[]): boolean {
  return signature.every((byte, index) => buffer[index] === byte);
}

const PDF = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-
const ZIP = [0x50, 0x4b, 0x03, 0x04]; // PK..
const JPEG = [0xff, 0xd8, 0xff];
const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function detected(extension: DetectedFile["extension"]): DetectedFile {
  const format: FormatDocument =
    extension === "jpg" || extension === "png" ? "image" : extension;
  return { format, extension, contentType: CONTENT_TYPES[extension] };
}

/**
 * PDF, JPEG et PNG par leur signature. DOCX et PPTX sont des archives ZIP :
 * on y cherche la partie principale (`word/document.xml`,
 * `ppt/presentation.xml`), dont le nom figure en clair dans l'archive.
 */
export function detectDocumentFile(buffer: Buffer): DetectedFile | null {
  if (startsWith(buffer, PDF)) {
    return detected("pdf");
  }

  if (startsWith(buffer, JPEG)) {
    return detected("jpg");
  }

  if (startsWith(buffer, PNG)) {
    return detected("png");
  }

  if (startsWith(buffer, ZIP)) {
    if (buffer.includes("word/document.xml")) {
      return detected("docx");
    }

    if (buffer.includes("ppt/presentation.xml")) {
      return detected("pptx");
    }
  }

  return null;
}

/** Taille en kilo-octets, comme `fileSizeInKiloOctets` côté frontend. */
export function sizeInKo(bytes: number): number {
  return Math.max(1, Math.round(bytes / 1024));
}

/**
 * En-tête `Content-Disposition` avec un nom lisible : repli ASCII pour les
 * anciens clients et `filename*` (RFC 5987) pour les accents.
 */
export function contentDisposition(
  type: "inline" | "attachment",
  titre: string,
  extension: string,
): string {
  const base =
    titre
      .replace(/[\\/:*?"<>|\r\n]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 150) || "document";
  const fileName = `${base}.${extension}`;
  const ascii = fileName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7e]/g, "_");

  return `${type}; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(fileName)}`;
}
