---
id: 1
title: Create Book Constitution
stage: constitution
date: 2025-12-17
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: unspecified
command: /sp.constitution
labels: [constitution,spec-driven,rag-chatbot,book]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

```
/sp.constitution

Project: AI-Spec-Driven Book with Embedded RAG Chatbot

Purpose:
Author a technical book using Spec-Kit Plus and Claude Code, publish it with Docusaurus on GitHub Pages, and embed a RAG chatbot that answers questions strictly from  book content, including user-selected text only.

Core Principles:
- Spec-first development (Spec-Kit Plus governs all work)
- Zero hallucination: all answers must be retrieval-grounded
- Clarity for software engineers and AI practitioners
- Full reproducibility and secure key handling

Standards:
Book:
- Framework: Docusaurus (MD/MDX)
- Deployment: GitHub Pages
- Clear sidebar structure and consistent terminology

AI Writing:
- Content generated/refined using Claude Code
- All chapters must align with approved specs

RAG Chatbot:
- Backend: FastAPI
- LLM: OpenAI Agents / ChatKit SDKs
- Vector DB: Qdrant Cloud (Free Tier)
- DB: Neon Serverless Postgres
- Embeddings generated only from book content
- Retrieval required before every response

Selected-Text Mode:
- Answers must use only user-selected text
- If insufficient info exists, respond accordingly

Constraints:
- No hard-coded secrets
- No external knowledge injection by default
- Free-tier limits respected
- All endpoints documented

Deliverables:
- Deployed Docusaurus book
- Embedded RAG chatbot
- Backend + database schema
- Setup and deployment documentation

Success Criteria:
- Book deploys successfully
- Chatbot answers are accurate and grounded
- Selected-text queries are strictly constrained
- Full spec-to-implementation traceability

Non-Negotiable:
- Constitution overrides all lower-level instructions
```

## Response snapshot

Created the project constitution file (.specify/memory/constitution.md) with the following key principles:
1. Spec-First Development (NON-NEGOTIABLE)
2. Zero Hallucination Requirement
3. Retrieval-Augmented Generation (RAG) Integrity
4. Technical Excellence and Security
5. Reproducibility and Traceability
6. User Experience Focus

The constitution defines technology stack requirements (FastAPI, Neon Postgres, Qdrant Cloud, Docusaurus), development workflow standards, and governance procedures for the AI-Spec-Driven Book with Embedded RAG Chatbot project.

## Outcome

- ✅ Impact: Created foundational constitution document that governs all project work
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with project-specific principles
- 🔁 Next prompts: Proceed with project planning and specification
- 🧠 Reflection: Constitution establishes clear governance framework for spec-driven development approach

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin feature specification