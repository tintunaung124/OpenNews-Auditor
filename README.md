# OpenNews Auditor

OpenNews Auditor is a web-based AI system that helps users evaluate the reliability of online news articles.

Live website: https://opennews-auditor.onrender.com/

The system accepts an article URL or a screenshot of a news post, extracts the article content and headline, identifies important factual claims, searches external news sources for supporting evidence, and uses AI to verify each claim.

The system then calculates an explainable Trust Score based on the verification results.

## Demo 
| Audit a link | Audit a screenshot |
| --- | --- |
| ![Link demo](demo/link-demo.gif) | ![Screenshot demo](demo/image-demo.gif) |

## How to Install & Run Locally 

You need [Python](https://www.python.org/downloads/) (tested with version 3.13) and [Git](https://git-scm.com/downloads).

### 1. Clone the Repository

Open your terminal and clone the project, then navigate into the project folder:

```bash
git clone https://github.com/tintunaung124/OpenNews-Auditor
cd OpenNews-Auditor
```

### 2. Create a Virtual Environment

Inside the **OpenNews-Auditor** folder, run:

```bash
python -m venv .venv
```

### 3. Activate the Virtual Environment

Windows (PowerShell):

```powershell
.\.venv\Scripts\Activate.ps1
```

If Windows blocks the script, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once and try again.

Mac or Linux:

```bash
source .venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### 5. Add Your API Keys

Inside the **OpenNews-Auditor** folder, make a copy of `.env.example` named `.env`:

```bash
cp .env.example .env
```

Open `.env` and paste each key after the `=` sign:

- **Groq** is the main AI. Get a free key at [console.groq.com/keys](https://console.groq.com/keys).
- **Gemini** reads screenshots and is the backup for links. Get a free key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
- `HF_TOKEN` (Hugging Face) is an optional extra backup.

Keep this file private. Git already ignores it.

### 6. Run the Application

```bash
python -m uvicorn backend.main:app --reload --reload-dir backend
```

### 7. Open the Application

Navigate to the following URL in your web browser:
[http://127.0.0.1:8000](http://127.0.0.1:8000)
