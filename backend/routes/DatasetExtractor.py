import re
import pandas as pd
from PyPDF2 import PdfReader

def extract_text_from_pdf(pdf_path):
    reader = PdfReader(pdf_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text


def clean_and_chunk_text(text, chunk_size=60):
    # Clean text
    text = re.sub(r'\s+', ' ', text)  # remove newlines, extra spaces
    sentences = re.split(r'(?<=[.!?]) +', text)

    # Chunk into small passages (good for MCQs)
    chunks, current_chunk = [], []
    for sentence in sentences:
        current_chunk.append(sentence)
        if len(" ".join(current_chunk).split()) > chunk_size:
            chunks.append(" ".join(current_chunk))
            current_chunk = []
    if current_chunk:
        chunks.append(" ".join(current_chunk))
    return chunks


def create_mcq_dataset(chunks):
    dataset = []
    for i, chunk in enumerate(chunks):
        input_text = f"generate mcq: {chunk}"
        
        # target is blank → you will fill it after annotation/fine-tuning
        target_text = "Q: <question here> A) <option1> B) <option2> C) <option3> D) <option4> Answer: <correct>"
        
        dataset.append({
            "input_text": input_text,
            "target_text": target_text,
            "type": "MCQ",
            "source": f"chunk_{i}"
        })
    return pd.DataFrame(dataset)


pdf_path = "kecs101.pdf"  # << put your NCERT PDF file here
text = extract_text_from_pdf(pdf_path)
chunks = clean_and_chunk_text(text, chunk_size=60)
df = create_mcq_dataset(chunks)


df.to_csv("t5_ncert_mcq_dataset.csv", index=False)
print("✅ Dataset saved as t5_ncert_mcq_dataset.csv")
print(df.head())
