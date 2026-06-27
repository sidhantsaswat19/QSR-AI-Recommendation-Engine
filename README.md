
# QSR-AI-Recommendation-Engine

QSR-AI-Recommendation-Engine is an intelligent food-tech platform designed to provide mood-based food recommendations and resource efficiency analytics. This repository houses the polyglot microservices architecture.

## 🏗 Architecture & Tech Stack

The system is split into three primary services:
- **Java Backend (`java-api`):** Manages user accounts, orders, and core business workflows.
- **Python ML (`python-ml`):** Handles the AI logic, mood-analysis algorithms, and recommendation engine.
- **Node.js Integration (`node-bridge`):** A lightweight service specifically for integrating and serving AI model outputs to the frontend/API.

## 🛠 Prerequisites

Ensure you have the following installed locally:
- [Docker & Docker Compose](https://www.docker.com/get-started)
- [JDK 17+](https://adoptium.net/) (for local Java dev)
- [Python 3.10+](https://www.python.org/) (for local ML dev)
- [Node.js 18+](https://nodejs.org/) (for local bridge dev)

## 🚀 Quick Start (Local Development)

Standardize your environment using Docker Compose. This will spin up all services, networking, and a shared database.

1. **Clone the repository:**
```bash
   git clone [https://github.com/sidhantsaswat19/QSR-AI-Recommendation-Engine](https://github.com/sidhantsaswat19/QSR-AI-Recommendation-Engine)
   cd QSR-AI-Recommendation-Engine
