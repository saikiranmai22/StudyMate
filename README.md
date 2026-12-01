# StudyMate

**An AI-powered study workspace that helps students learn from their own study materials.**

StudyMate is a full-stack web application where students can upload PDF documents, ask questions about their content using AI, and organize their learning through conversations and rich-text notes.

## Features

- **User Authentication** – Secure registration and login using Spring Security, BCrypt password hashing, and JWT.
- **Study Workspaces** – Create and access separate workspaces for organizing study materials.
- **PDF Upload** – Upload PDF documents with file validation and text extraction using Apache PDFBox.
- **AI-Powered Chat** – Ask questions about uploaded study materials using Google's Gemini API.
- **Retrieval-Augmented Generation (RAG)** – Generate context-aware answers using document chunks and semantic similarity search.
- **Document Embeddings** – Generate and store document embeddings in MySQL for semantic retrieval.
- **Source References** – View relevant document sources associated with AI responses.
- **Conversation History** – Create, access, and delete conversations within workspaces.
- **Rich-Text Notes** – Create and edit notes with formatting options, headings, lists, text colors, and highlighting.
- **Save AI Responses** – Save useful AI-generated responses as notes.
- **Theme Switching** – Switch between light and dark themes.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI and Styling | CSS, Tiptap |
| Backend | Java, Spring Boot |
| Security | Spring Security, JWT, BCrypt |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Database Migrations | Flyway |
| PDF Processing | Apache PDFBox |
| AI Integration | Google Gemini API |
| Embeddings | Gemini Embedding API |
| Build Tool | Maven |
| API Testing | Postman |
| Version Control | Git, GitHub |

## Architecture

```text
                  STUDYMATE
                      |
          +-----------+-----------+
          |                       |
       Frontend                Backend
     React + TypeScript       Spring Boot
          |                       |
          |                  Spring Security
          |                       |
          |                  REST APIs
          |                       |
          +-----------------------+
                      |
                  MySQL Database
                      |
             Documents and Embeddings
                      |
                Gemini API
```

## How RAG Works

StudyMate uses Retrieval-Augmented Generation to answer questions based on uploaded study materials.

1. **Upload:** The user uploads a PDF document to a workspace.
2. **Extraction:** Apache PDFBox extracts the text from the PDF.
3. **Chunking:** The extracted text is divided into smaller overlapping chunks.
4. **Embedding:** Gemini generates vector embeddings for the document chunks.
5. **Storage:** The chunks and their embeddings are stored in MySQL.
6. **Retrieval:** When the user asks a question, StudyMate generates a query embedding and retrieves relevant document chunks using cosine similarity.
7. **Generation:** The retrieved context and user question are sent to Gemini to generate an answer.
8. **Sources:** Relevant document references are returned alongside the AI response.

## Project Structure

```text
studymate/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   ├── package.json
│   └── vite.config.ts
│
├── src/
│   └── main/
│       ├── java/com/studymate/studymate/
│       │   ├── auth/
│       │   ├── user/
│       │   ├── workspace/
│       │   ├── document/
│       │   ├── conversation/
│       │   ├── note/
│       │   └── common/
│       │
│       └── resources/
│           ├── application.properties
│           └── db/migration/
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## Getting Started

### Prerequisites

- Java 25 (JDK 25)
- Node.js and npm
- MySQL 8 or a compatible MySQL instance
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd studymate
```

### 2. Set Up the Database

Create a MySQL database:

```sql
CREATE DATABASE studymate_db;
```

Flyway automatically runs the database migrations when the backend starts.

### 3. Configure Environment Variables

Configure the following environment variables before starting the backend:

| Variable | Description |
|---|---|
| `DB_USERNAME` | MySQL database username |
| `DB_PASSWORD` | MySQL database password |
| `JWT_SECRET` | Secure Base64-encoded JWT signing key (at least 32 bytes) |
| `GEMINI_API_KEY` | Google Gemini API key |

Do not commit actual credentials or API keys to GitHub.

### 4. Run the Backend

From the repository root:

**Windows:**

```bash
.\mvnw.cmd spring-boot:run
```

**Linux/macOS:**

```bash
./mvnw spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at the local URL printed by Vite, usually:

```text
http://localhost:5173
```

## API Overview

StudyMate exposes REST APIs for:

- User registration and authentication
- Workspace creation and retrieval
- PDF document uploads
- Document processing and retrieval
- AI conversation creation and message handling
- Conversation history and deletion
- Note creation, editing, retrieval, and deletion
- Saving AI responses as notes

All protected endpoints require JWT authentication.

## Security

- Passwords are hashed using BCrypt.
- JWT is used for authenticated API access.
- Workspace and resource access is checked against the authenticated user.
- Gemini API credentials remain on the backend.
- Database credentials and JWT secrets are supplied through environment variables.
- Uploaded documents are validated before processing.

## Future Improvements

- Hybrid retrieval using keyword search and vector similarity.
- Improved retrieval through reranking.
- Conversational RAG with chat-history-aware retrieval.
- Improved document chunking and retrieval quality.
- AI-generated quizzes and flashcards.
- Learning activity tracking.
- Profile and account management enhancements.

## Author

Developed as a personal full-stack project to explore backend engineering, AI application development, and Retrieval-Augmented Generation.

---

**StudyMate – Your personal AI-powered study workspace.**