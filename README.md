# 📄 PDF-based RAG Backend (Single PDF)

This project is a **backend-only implementation of a basic RAG (Retrieval-Augmented Generation) system** using a **single PDF file** that already exists inside the project folder.

The backend processes the PDF, creates embeddings, stores them in **Qdrant Vector Database**, and answers user queries based only on the PDF content.

---

## 🎯 Purpose of the Project

The main goal of this project is to demonstrate:

- How **RAG works at backend level**
- How to load and process a **PDF document**
- How to store embeddings in a **vector database**
- How to retrieve relevant context and generate answers using an LLM
- How to use **Docker only for vector DB (Qdrant)**

This project is designed to be **interview-ready** and focused on **core RAG logic**, without frontend or unnecessary complexity.

---

## 🧠 What is RAG?

**Retrieval-Augmented Generation (RAG)** is a technique where:

1. A document (PDF) is converted into embeddings  
2. Embeddings are stored in a vector database  
3. When a question is asked:
   - Relevant chunks are retrieved from the vector DB
   - The retrieved content is passed to the LLM
   - The LLM generates an answer **strictly based on the document**

This approach reduces hallucinations and improves accuracy.

---

## 🛠 Tech Stack

- Node.js
- Express.js
- LangChain
- OpenAI API (for embeddings and generation)
- Qdrant Vector Database
- Docker (only to run Qdrant)

---

## 📄 PDF Handling

- The project works with **a single PDF file**
- The PDF is already present inside the project folder
- No file upload API is involved
- PDF text is loaded and chunked during backend execution

---

## 🔄 Application Flow

1. Backend loads the PDF from local folder  
2. PDF text is split into chunks  
3. Embeddings are generated for each chunk  
4. Embeddings are stored in Qdrant  
5. User sends a question via API  
6. Relevant chunks are retrieved from Qdrant  
7. LLM generates the final response using retrieved context  

---

## 🐳 Docker Usage (Qdrant Only)

Docker is used **only to spin up Qdrant Vector Database**.

Start Qdrant using Docker:

```bash
docker-compose up -d
