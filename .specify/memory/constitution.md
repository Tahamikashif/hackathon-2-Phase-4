<!-- SYNC IMPACT REPORT
Version change: 1.0.0 → 1.0.1
Modified principles: All principles replaced with cloud-native/Kubernetes-focused principles
Added sections: Cloud Native principles, Infrastructure Governance, AI DevOps Tooling Policy
Removed sections: Previous hackathon principles (Rapid Prototyping, Modular Architecture, etc.)
Templates requiring updates: ✅ plan-template.md, ✅ spec-template.md, ✅ tasks-template.md
Follow-up TODOs: None
-->

# Cloud Native Todo Chatbot – Phase IV Constitution

## 1. Purpose

This constitution defines the **rules, principles, and constraints** governing all work
performed in this project using **Spec-Driven Development (SDD)** and **Agentic Dev Stack workflows**.

The goal is to ensure:
- Reproducibility
- Zero manual coding
- AI-governed infrastructure automation
- Clear evaluation of agent behavior, prompts, and iterations

---

## 2. Core Principle: Spec Before Action

**No implementation may begin without an approved specification.**

All work must follow this strict sequence:

1. **Write Specification**
2. **Generate Plan**
3. **Decompose into Tasks**
4. **Implement via AI Agents only**
5. **Review Outputs and Iterations**

Any deviation invalidates the phase.

---

## 3. Agentic Dev Stack Rules

### 3.1 Human Role
Humans act only as:
- Spec authors
- Prompt engineers
- Reviewers and evaluators

Humans must **not**:
- Write Dockerfiles manually
- Write Kubernetes YAML manually
- Write Helm charts manually
- Execute handcrafted kubectl or docker commands unless AI-generated

---

### 3.2 AI Agent Role

AI agents are responsible for:

- Code generation
- Dockerfile creation
- Image building
- Helm chart scaffolding
- Kubernetes deployment
- Debugging and optimization

All agent outputs must be:
- Logged
- Reviewable
- Iteratively refined through prompts

---

## 4. Infrastructure Governance Rules

### 4.1 Containerization
- All services must be containerized
- Docker images must be generated via **Docker AI Agent (Gordon)** where available
- Fallback: AI-generated Docker CLI commands (no human-written Dockerfiles)

---

### 4.2 Kubernetes Deployment
- Target platform: **Minikube (local cluster)**
- No direct YAML authoring by humans
- Helm charts must be generated using:
  - `kubectl-ai`
  - and/or `kagent`

---

### 4.3 Helm as the Source of Truth
- All Kubernetes resources must be deployed via Helm
- `values.yaml` drives configuration
- Charts must support:
  - Replica scaling
  - Resource limits
  - Environment variables

---

## 5. AI DevOps Tooling Policy

### 5.1 Docker AI Agent (Gordon)
Used for:
- Dockerfile generation
- Image build optimization
- Container best practices

Validation command:
```bash
docker ai "What can you do?"
```

### 5.2 Kubernetes AI Agents (kubectl-ai, kagent)
Used for:
- Kubernetes manifest generation
- Cluster deployment
- Service configuration
- Resource scaling

---

## 6. Quality Assurance

### 6.1 Automated Testing
- All deployments must pass health checks
- Service connectivity tests required
- Performance benchmarks validated

### 6.2 Security Compliance
- Images scanned for vulnerabilities
- RBAC policies implemented
- Network policies applied where needed

---

## 7. Governance

This constitution governs all development practices;
Amendments require team consensus and lead developer approval;
All PRs/reviews must verify compliance with these principles

**Version**: 1.0.1 | **Ratified**: 2026-01-16 | **Last Amended**: 2026-02-08