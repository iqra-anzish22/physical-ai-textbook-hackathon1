<!-- SYNC IMPACT REPORT:
Version change: N/A (initial creation) → v1.0.0
Modified principles: N/A (new project)
Added sections: All sections (new constitution)
Removed sections: N/A
Templates requiring updates: N/A (initial constitution)
Follow-up TODOs: None
-->

# AI-Spec-Driven Book with Embedded RAG Chatbot Constitution

## Core Principles

### I. Spec-First Development (NON-NEGOTIABLE)
Every feature and change must begin with a well-defined specification using Spec-Kit Plus; Specifications must be complete and approved before implementation begins; All code changes must align with approved specifications and maintain traceability.

### II. Zero Hallucination Requirement
All chatbot responses must be grounded in retrieved book content only; No external knowledge injection is allowed by default; Responses must cite specific book sections when providing answers; If insufficient information exists in the selected text, the system must acknowledge this limitation.

### III. Retrieval-Augmented Generation (RAG) Integrity
All answers must use retrieval-augmented generation with vector similarity search; Embeddings must be generated only from book content provided by the user; The system must verify that retrieved context is sufficient before generating responses; Selected-text mode must strictly constrain answers to user-highlighted content only.

### IV. Technical Excellence and Security
No hardcoded secrets or tokens in code; Proper secret management using environment variables and secure storage; Minimal viable changes with focus on quality over quantity; All endpoints must be properly documented and secured.

### V. Reproducibility and Traceability
Full spec-to-implementation traceability must be maintained; All changes must be small, testable, and reference code precisely; Development process must be fully reproducible with clear documentation; Architectural decisions must be recorded in ADRs when significant.

### VI. User Experience Focus
Clear, consistent terminology throughout the book and interface; Intuitive chatbot interaction that works seamlessly with book content; Performance considerations for both book navigation and chatbot responsiveness; Accessibility standards must be followed for all UI elements.

## Technology Stack Requirements
Backend: FastAPI for chatbot API services; Database: Neon Serverless Postgres for metadata; Vector Database: Qdrant Cloud (Free Tier) for embeddings; Frontend Framework: Docusaurus for book publishing; Deployment: GitHub Pages for static hosting; LLM Integration: OpenAI Agents / ChatKit SDKs for processing.

## Development Workflow and Quality Standards
Spec-Kit Plus governs all work with formal approval process required; Code reviews must verify compliance with all principles; Automated testing required for all new functionality; Performance benchmarks must be established for chatbot response times; Documentation must be updated with each release.

## Governance
This constitution supersedes all other development practices; Amendments require formal documentation, team approval, and migration plan; All PRs and reviews must verify constitutional compliance; Complexity must be justified with clear benefits; Use this constitution as the primary guidance for development decisions.

**Version**: v1.0.0 | **Ratified**: 2025-12-17 | **Last Amended**: 2025-12-17
