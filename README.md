# Skill Swap Platform

A full-stack web application enabling users to register, authenticate, and exchange skills within a community platform. Built as a monorepo with a **Vue 3 + Vite** frontend and a **Node.js + Express + PostgreSQL (Sequelize)** backend.

## Live Links
* **Frontend (Vercel):** Deployed via `/client` root directory
* **Backend API (Render):** Node.js/Express REST API with `/api/health` monitoring endpoint
* **Database:** Managed PostgreSQL via Sequelize ORM

---

## System Architecture

The repository follows a monorepo structure separating client and server responsibilities:

```text
skill-swap-app/
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # Automated test & build pipeline
├── client/                    # Vue 3 + Vite frontend application
│   ├── src/
│   │   ├── views/             # Page views (Register, Login, etc.)
│   │   ├── router/            # Vue Router configuration
│   │   └── main.js            # Application entry point
│   └── package.json
├── server/                    # Node.js + Express backend API
│   ├── config/
│   │   └── database.js        # Singleton Sequelize connection
│   ├── controllers/           # Route handler logic
│   ├── middleware/
│   │   └── errorHandler.js    # Centralized error middleware
│   ├── routes/                # Express route definitions
│   ├── tests/                 # Jest & Supertest test suites
│   ├── server.js              # Express app entry point
│   └── package.json
└── README.md
