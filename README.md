# Local AI Knowledge Assistant

A full-stack web app for asking questions about your own documents. You upload files, ask something like "What does the documentation say about installing the application?", and get an answer that names the documents it came from.

It is designed to run locally: the AI models are hosted with [Ollama](https://ollama.com/), so no paid APIs or cloud services are needed. Answers use Retrieval-Augmented Generation (RAG), which means the app finds the relevant parts of your documents and gives them to the model along with your question.

> **Status:** early setup. The frontend and backend run, but both are still starter templates and are not connected yet. The features and architecture below are the plan. See [Roadmap](#roadmap) for progress.

## Planned features

- Upload TXT, Markdown and PDF documents
- Ask questions in a web-based chat
- Find relevant passages by meaning, using vector search
- Get answers from a local model, with the source documents shown
- Keep basic conversation history

## Tech stack

| Part | Technology | Status |
| --- | --- | --- |
| Frontend | React 19, TypeScript, Vite, Oxlint | Set up |
| Backend | C#, ASP.NET Core Web API on .NET 10, OpenAPI | Set up |
| Local AI models | Ollama (chat and embedding models not chosen yet) | Planned |
| Document and vector storage | Not chosen yet | Planned |

## Planned architecture

```mermaid
flowchart TD
    User --> UI[React / TypeScript frontend]
    UI --> API[ASP.NET Core Web API]
    API --> RAG[RAG and application services]
    RAG --> Ollama[Ollama]
    RAG --> Data[(Data and vector storage)]
```

**When a document is uploaded:**

1. Extract its text.
2. Split the text into smaller chunks.
3. Generate an embedding for each chunk with a local model. An embedding is a list of numbers that represents the text's meaning.
4. Store the chunks and embeddings so they can be searched.

**When a question is asked:**

1. Generate an embedding for the question.
2. Search for the chunks closest to it in meaning.
3. Build a prompt from those chunks and the question.
4. Send the prompt to a model in Ollama.
5. Return the answer with its source documents.

## Getting started

You need:

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) 20.19+ or 22.12+

Run the backend and frontend in separate terminals, starting from the repository root.

### Backend

```bash
cd backend
dotnet run --launch-profile http
```

The API runs at `http://localhost:5228`. To check that it works, open one of these:

- `http://localhost:5228/weatherforecast`: sample endpoint from the template
- `http://localhost:5228/openapi/v1.json`: OpenAPI document (development only)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the URL that Vite prints, which is `http://localhost:5173` by default.

## Other commands

Run the `npm` commands from `frontend/` and `dotnet build` from `backend/`.

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks and builds the frontend into `frontend/dist/` |
| `npm run preview` | Serves the built frontend locally |
| `npm run lint` | Lints the frontend with Oxlint |
| `dotnet build` | Builds the backend |

## Project structure

```text
backend/
  Controllers/    API endpoints
  Properties/     Local launch profiles and ports
  Program.cs      App setup and middleware
frontend/
  public/         Static files
  src/            React app (starts at main.tsx)
```

## Roadmap

**Foundation**

- [x] Create the React/TypeScript frontend
- [x] Create the ASP.NET Core backend
- [ ] Connect the frontend to the API
- [ ] Choose a local data-storage approach

**Local AI chat**

- [ ] Install and configure Ollama
- [ ] Call Ollama from the backend
- [ ] Build a basic chat interface

**Document processing**

- [ ] Upload documents
- [ ] Extract text
- [ ] Split text into chunks
- [ ] Generate embeddings locally
- [ ] Store and search embeddings

**Question answering**

- [ ] Add semantic search
- [ ] Complete the RAG workflow
- [ ] Show sources with answers
- [ ] Add conversation history

**Quality**

- [ ] Add error handling and logging
- [ ] Add automated tests
- [ ] Document the architecture and major technical decisions

Possible later additions include streaming responses, authentication, more document formats, tool calling, agents, MCP tools and evaluations.
