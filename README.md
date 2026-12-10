# RAG System

**[Try the live demo](https://rag-system-lemon.vercel.app/)**

Ask a question about a PDF and follow the citation to the page that supports the answer. Start with the fictional [Harbor Library Room Booking Guide](rag-ui/public/sample/harbor-library-room-booking-guide.pdf) and ask **How do I cancel my reservation?** The answer links to page 3.

![The RAG System demo showing a cancellation answer and a page 3 citation](docs/demo.png)

## Run locally

Use Node.js 22.12 or later in an active LTS release.

```bash
git clone https://github.com/nikitabiradar24/RAG_System.git
cd RAG_System/rag-ui
npm ci
npm run dev
```

Open the local address printed by Vite. Try a suggested question, then ask **What is the Wi-Fi password?** to see how the demo handles a question the guide leaves unanswered.

## How the sample demo works

```mermaid
flowchart LR
    Guide[Page-numbered guide data] --> PDF[Sample PDF]
    Guide --> Index[Passage index]
    Question[Question] --> Match[Lexical retrieval]
    Index --> Match
    Match --> Answer[Verbatim excerpt or no match]
    Answer --> Citation[Source page link]
    Citation --> PDF
```

The public demo uses browser-side lexical retrieval over nine passages from a single PDF. It scores matches against section headings and declines when it cannot pick a unique best passage. This keeps the demo usable without credentials or a running model. The small index uses hand-authored synonyms and works best with one topic per question. The PDF and the index share [one source file](rag-ui/src/sample-guide.json), so page numbers and excerpts can be checked together. To regenerate the PDF after editing that file, install ReportLab and run `python scripts/build_sample_pdf.py` from the repository root.

## Evaluation

Run `npm test` from `rag-ui/`. The [18 sample questions](rag-ui/test/sampleSearch.test.js) check that 13 answerable questions return the expected excerpt and page, and that five unsupported questions are declined. On this fixed sample suite, the demo returned **13/13 correct excerpts and pages** and made **5/5 correct declines**. Run `npm run lint` and `npm run build` from the same directory.

## Local n8n integration

For the original PDF upload and chat interface, copy [`rag-ui/.env.example`](rag-ui/.env.example) to `rag-ui/.env.local`, set `VITE_ENABLE_LOCAL_N8N=true`, and set the two webhook URLs for your n8n workflows. Restart the Vite development server. The Vite proxy keeps the webhook addresses outside the client bundle.

The upload hook receives multipart fields `file`, `fileName`, and `sessionId`. The chat hook receives JSON with `chatInput` and `sessionId`. An n8n workflow can use that session ID to scope retrieval and conversation history. This mode requires your running ingestion and chat workflows. The architecture from the original project uses n8n, ChromaDB, and Ollama with Llama 3. Workflow exports are required to reproduce that backend.

## Deploy on Vercel

Import the GitHub repository in Vercel and set **Root Directory** to `rag-ui` and **Framework Preset** to **Vite**. The default build command is `npm run build` and the output directory is `dist`. The sample demo builds with no environment variables. After deployment, open the public URL in a signed-out browser, ask the cancellation question, and follow the page 3 citation.

Built by [Nikita Biradar](https://github.com/nikitabiradar24).
