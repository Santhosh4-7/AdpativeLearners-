🧠 NeuroWeb – Local Setup Guide

This project consists of:

Python scripts (dataset extraction & NLP)

Node.js / Express backend

React frontend

✅ Prerequisites

Make sure these are installed before starting:

Node.js (v18+ recommended)
👉 https://nodejs.org

Python (v3.9 or higher)
👉 https://www.python.org

Git

Check versions:

node -v
npm -v
python --version

📦 1. Clone the Repository
git clone <REPO_URL>
cd neuroweb

🐍 2. Python Setup
Install Python dependencies

From the project root (neuroweb/):

pip install -r requirements.txt

Python dependencies used

pandas

PyPDF2

PyMuPDF (fitz)

transformers

Run Python scripts
python script.py


(or)

python DatasetExtractor.py

⚙️ 3. Backend Setup (Node.js / Express)
Navigate to backend
cd backend

Install backend dependencies
npm install

Environment variables

Ensure backend/.env exists.

Example:

PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key

Run backend server
node index.js


or (for development):

npx nodemon index.js


Backend will run on:

http://localhost:5000

🎨 4. Frontend Setup (React)
Navigate to frontend
cd ../frontend

Install frontend dependencies
npm install

Environment variables

Ensure frontend/.env exists.

Example:

REACT_APP_API_URL=http://localhost:5000

Start React app
npm start


Frontend will run on:

http://localhost:3000

🔁 5. Recommended Run Order

Open 3 terminals:

1️⃣ Backend

cd backend
node index.js


2️⃣ Frontend

cd frontend
npm start


3️⃣ Python (optional / when needed)

python script.py

🧪 Troubleshooting
PyMuPDF import error

If fitz fails:

pip install pymupdf

MongoDB connection issue

Ensure MongoDB is running

Check MONGO_URI in .env

React env not loading

Restart npm start

Ensure variables start with REACT_APP_
