
import json
import re
from pathlib import Path

import fitz  # PyMuPDF


# Project paths
PROJECT_ROOT = Path(__file__).resolve().parent.parent

PDF_PATH = (
    PROJECT_ROOT
    / "public"
    / "resume"
    / "Akash_Mahendrakar_Resume_ATS.pdf"
)

OUTPUT_PATH = (
    PROJECT_ROOT
    / "public"
    / "data"
    / "resume-index.json"
)


SECTION_HEADINGS = {
    "professional summary",
    "technical skills",
    "professional experience",
    "awards and recognition",
    "projects",
    "certifications",
    "education",
}


def clean_text(text):
    """Normalize extracted PDF text."""
    text = text.replace("\u2022", " ")
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def extract_pdf_text(pdf_path):
    """Extract text from every page of the resume."""
    if not pdf_path.exists():
        raise FileNotFoundError(
            f"Resume PDF not found: {pdf_path}"
        )

    document = fitz.open(pdf_path)

    pages = []

    for page_number, page in enumerate(document, start=1):
        text = page.get_text("text")

        if text.strip():
            pages.append({
                "page": page_number,
                "text": text
            })

    document.close()

    if not pages:
        raise ValueError(
            "No readable text found in the resume PDF."
        )

    return pages


def build_chunks(pages):
    """Group resume content into meaningful sections."""
    chunks = []
    current_section = "General"
    current_lines = []

    def save_chunk():
        text = clean_text(" ".join(current_lines))

        if len(text) >= 20:
            chunks.append({
                "id": f"chunk-{len(chunks) + 1}",
                "section": current_section,
                "text": text
            })

    for page in pages:
        for raw_line in page["text"].splitlines():
            line = clean_text(raw_line)

            if not line:
                continue

            heading = line.lower().strip(" :")

            if heading in SECTION_HEADINGS:
                save_chunk()
                current_lines = []
                current_section = line.title()
                continue

            # Keep individual bullets and statements searchable.
            if current_lines and len(" ".join(current_lines)) > 650:
                save_chunk()
                current_lines = []

            current_lines.append(line)

        save_chunk()
        current_lines = []

    return chunks


def main():
    print("Reading resume PDF...")

    pages = extract_pdf_text(PDF_PATH)
    chunks = build_chunks(pages)

    if not chunks:
        raise ValueError(
            "Resume extraction succeeded, but no usable chunks were generated."
        )

    result = {
        "source": "Akash_Mahendrakar_Resume_ATS.pdf",
        "page_count": len(pages),
        "chunk_count": len(chunks),
        "chunks": chunks
    }

    OUTPUT_PATH.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    OUTPUT_PATH.write_text(
        json.dumps(result, indent=2, ensure_ascii=False),
        encoding="utf-8"
    )

    print(f"Pages processed: {len(pages)}")
    print(f"Chunks generated: {len(chunks)}")
    print(f"Index saved to: {OUTPUT_PATH}")

    print("Resume indexing completed successfully.")


if __name__ == "__main__":
    main()
