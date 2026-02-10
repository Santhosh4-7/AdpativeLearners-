import fitz  # PyMuPDF
import pandas as pd
from transformers import pipeline

# ===== CONFIG =====
PDF_PATH = r"C:\Users\santh\Downloads\kecs102.pdf"
OUTPUT_CSV = "cs_11_12_original_summary.csv"

# Load summarization model
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

# Extract text from PDF
def extract_text(pdf_path):
    doc = fitz.open(pdf_path)
    full_text = ""
    for page in doc:
        full_text += page.get_text()
    return full_text

# Split text into manageable chunks
def chunk_text(text, chunk_size=400):
    words = text.split()
    return [" ".join(words[i:i+chunk_size]) for i in range(0, len(words), chunk_size)]

# Run extraction
print("Reading PDF...")
text = extract_text(PDF_PATH)
chunks = chunk_text(text)

# Build dataset
data = []
print("Generating summaries...")

for chunk in chunks:
    if len(chunk) < 150:
        continue
    try:
        summary = summarizer(chunk, max_length=80, min_length=30, do_sample=False)[0]["summary_text"]
        data.append({
            "original": chunk,
            "summary": summary
        })
    except:
        continue

# Save as CSV
df = pd.DataFrame(data)
df.to_csv(OUTPUT_CSV, index=False)

print("✅ Dataset saved as:", OUTPUT_CSV)
