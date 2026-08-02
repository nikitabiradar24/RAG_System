# 📚 RAG Chatbot using React, n8n, ChromaDB & Llama 3

A **Retrieval-Augmented Generation (RAG)** chatbot that enables users to upload PDF documents and ask questions about their content using natural language. The application leverages **n8n** for workflow orchestration, **ChromaDB** for vector storage, **Hugging Face** for embeddings, **Llama 3 (Ollama)** as the Large Language Model (LLM), and **React.js** for an interactive frontend.

---

## 🚀 Features

- 📄 Upload PDF documents
- ✂️ Automatic document parsing and chunking
- 🧠 Generate embeddings using Hugging Face
- 🔍 Store and retrieve embeddings from ChromaDB
- 🤖 Context-aware responses using Llama 3 (Ollama)
- 💬 Interactive chat interface
- ⚡ Automated RAG pipeline with n8n
- ☁️ Cloud deployment with Vercel and Railway

---

# 🏗️ System Architecture

```
                    +----------------------+
                    |     React Frontend   |
                    |      (Vercel)        |
                    +----------+-----------+
                               |
                      Upload PDF / Query
                               |
                    +----------v-----------+
                    |         n8n          |
                    |     (Railway)        |
                    +----------+-----------+
                               |
          +--------------------+--------------------+
          |                                         |
          |                                         |
+---------v---------+                     +----------v----------+
| PDF Processing    |                     | Hugging Face        |
| Text Chunking     |                     | Embedding Model     |
+---------+---------+                     +----------+----------+
          |                                         |
          +--------------------+--------------------+
                               |
                         Vector Embeddings
                               |
                        +------v-------+
                        |   ChromaDB   |
                        |  (Railway)   |
                        +------+-------+
                               |
                    Retrieve Relevant Chunks
                               |
                        +------v-------+
                        | Llama 3      |
                        | (Ollama)     |
                        +------+-------+
                               |
                        AI Generated Answer
                               |
                    +----------v-----------+
                    |     React UI         |
                    +----------------------+
```

---

# 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- n8n Workflow Automation

### Large Language Model
- Llama 3 (Ollama)

### Embedding Model
- Hugging Face Embeddings

### Vector Database
- ChromaDB

### Deployment
- Vercel (Frontend)
- Railway (Backend & ChromaDB)

### APIs
- REST APIs
- Webhooks

---

# 📂 Project Structure

```
RAG-Chatbot/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── App.jsx
│
├── backend/
│   ├── n8n Workflows
│   └── ChromaDB
│
├── README.md
└── .env
```

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/nikitabiradar24/rag-chatbot.git

cd rag-chatbot
```

---

## 2. Install Frontend Dependencies

```bash
cd frontend

npm install

npm start
```

---

## 3. Start Ollama

```bash
ollama run llama3
```

---

## 4. Start ChromaDB

```bash
chroma run
```

or

```bash
docker run -p 8000:8000 chromadb/chroma
```

---

## 5. Start n8n

```bash
n8n start
```

---

# 🔗 Configure Webhooks

Update the webhook URLs in your React application.

```javascript
Upload Webhook:
http://localhost:5678/webhook-test/ingest

Chat Webhook:
http://localhost:5678/webhook-test/ask
```

---

# 📖 Workflow

1. User uploads a PDF document.
2. n8n receives the uploaded file.
3. The document is parsed and split into smaller chunks.
4. Hugging Face generates vector embeddings for each chunk.
5. Embeddings are stored in ChromaDB.
6. User asks a question.
7. The query is embedded and matched against stored vectors.
8. ChromaDB retrieves the most relevant document chunks.
9. The retrieved context is passed to Llama 3 running on Ollama.
10. Llama 3 generates a context-aware answer.
11. The response is displayed in the React application.

---

# ☁️ Deployment

## Frontend
- **Platform:** Vercel
- **Framework:** React.js

## Backend
- **Platform:** Railway
- **Services:**
  - n8n Workflow Automation
  - ChromaDB Vector Database

---

# 📸 Application Features

- 📄 Upload PDF documents
- 🔍 Semantic search over uploaded documents
- 💬 AI-powered question answering
- 📚 Context-aware retrieval using RAG
- ⚡ Fast document indexing
- 🎨 Responsive chat interface

---

# 🔮 Future Enhancements

- Multiple document support
- Authentication & user management
- Conversation history
- Source citations
- Streaming AI responses
- Support for multiple LLMs
- Cloud storage integration

---

# 👩‍💻 Author

**Nikita Biradar**

- **GitHub:** https://github.com/nikitabiradar24
- **LinkedIn:** https://www.linkedin.com/in/nikita-biradar/

---

# ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on GitHub.
