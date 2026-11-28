# Vehicle Service Management System (VSMS)

A full-stack **Vehicle Service Management System (VSMS)** engineered to digitize, organize, and streamline automobile service center workflows, maintenance history tracking, and operational monitoring. Built with a Python/Flask backend (`app.py`) and a Next.js frontend (`static`), the platform is deployed on Vercel at [vsms-vehicleflow.vercel.app](https://vsms-vehicleflow.vercel.app).

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Key Features](#key-features)
3. [Architecture & Tech Stack](#architecture--tech-stack)
4. [Repository Structure](#repository-structure)
5. [Local Setup & Installation](#local-setup--installation)
6. [Changes Made (`ui-updates`)](#changes-made-ui-updates)
7. [Future Goals & Roadmap](#future-goals--roadmap)

---

## Project Overview

Traditional vehicle service operations often rely on scattered logs or manual status tracking, making it difficult to monitor ongoing jobs, maintenance records, and service turnaround times. **VSMS** provides a unified web application where vehicle service records, job statuses, and operational data can be managed cleanly through an intuitive dashboard backed by a structured API and database layer.

---

## Key Features

* **Centralized Service Tracking**: Manage vehicle service entries, maintenance details, and service lifecycle statuses in one interface.
* **Full-Stack API Integration**: Seamless communication between the Next.js frontend and the Python/Flask backend server (`app.py`).
* **Database Persistence**: Structured backend database integration configured via environment variables for reliable storage and retrieval of service records.
* **Modern Interactive UI**: Dark-mode interface enhanced with fluid motion choreography and translucent liquid-glass surface components.
* **Cloud Deployment Ready**: Configured with `vercel.json` for straightforward preview and production deployments on Vercel.

---

## Architecture & Tech Stack

* **Frontend**: Next.js, React, TypeScript (`static/app/layout.tsx`), custom CSS (`lusion-liquid-glass.css`), and interactive client-side motion scripts (`lusion-engine.js`).
* **Backend**: Python, Flask (`app.py`) handling server routes, API endpoints, and request routing/proxying.
* **Database & Configuration**: Relational/cloud database integration managed through `.env` environment configuration.
* **Deployment & Tooling**: Vercel (`vercel.json`), Git/GitHub feature-branch workflow (`ui-updates`).

---

## Repository Structure

    Vehicle-Service-Management-System-VSMS-/
    ├── app.py                              # Flask backend server, routes, and proxy handling
    ├── vercel.json                         # Vercel deployment and routing rules
    ├── README.md                           # Project documentation, UI changelog, and roadmap
    └── static/                             # Next.js frontend application
        ├── app/
        │   └── layout.tsx                  # Root layout integrating global styles & UI scripts
        ├── public/
        │   ├── lusion-engine.js            # Interactive UI animation & motion engine
        │   └── lusion-liquid-glass.css     # Liquid-glass dark-mode styling system
        ├── package.json                    # Frontend dependencies and scripts
        └── package-lock.json               # Locked dependency tree

---

## Local Setup & Installation

### Prerequisites

* Python 3.x installed on your system
* Node.js (v18+) and npm installed
* Git configured locally

### Step-by-Step Setup

1. **Clone the repository and switch to the `ui-updates` branch:**

       git clone https://github.com/nateshnalva-3662/Vehicle-Service-Management-System-VSMS-.git
       cd Vehicle-Service-Management-System-VSMS-
       git checkout ui-updates

2. **Configure environment variables:**
   Create a `.env` file in the project root directory and add your database connection string and required application secrets (ensure `.env` remains excluded from Git).

3. **Install frontend dependencies and run the Next.js development server:**

       cd static
       npm install
       npm run dev

4. **Start the Flask backend server (from the root folder):**

       cd ..
       python app.py

5. **Open the application in your browser:**
   Visit the local frontend/backend URL printed in your terminal (typically `http://localhost:3000` for Next.js and `http://127.0.0.1:5000` for Flask).

---

## Changes Made (`ui-updates`)

All recent updates focus on elevating the visual experience and responsiveness of the frontend without altering or breaking existing backend service workflows:

* **Lusion-Inspired Interactive UI Engine (`static/public/lusion-engine.js`)**: Implemented a lightweight client-side motion and interaction engine to deliver smooth transitions, dynamic visual feedback, and cohesive UI state choreography across the interface.
* **Liquid-Glass Styling System (`static/public/lusion-liquid-glass.css`)**: Designed and integrated a modern dark-mode liquid-glass visual layer featuring translucent surfaces, subtle highlights, depth layering, and clean typography contrast.
* **Root Layout & Asset Wiring (`static/app/layout.tsx`, `static/package-lock.json`)**: Updated the Next.js root layout to load the custom liquid-glass stylesheet and Lusion UI engine cleanly on initial render while keeping dependency lockfiles synchronized.
* **Documentation Overhaul (`README.md`)**: Expanded project documentation to cover full-stack architecture, local setup instructions, recent UI enhancements, and upcoming engineering goals.

---

## Future Goals & Roadmap

* **PR Merge & Vercel Deployment Authorization**: Finalize pull request review on `ui-updates` and approve Vercel team deployment checks so live preview and production builds deploy automatically.
* **Cross-Device UI & Accessibility Refinement**: Fine-tune responsive layouts across mobile, tablet, and desktop viewports, and verify glass-surface contrast and readability under varied lighting/display settings.
* **Backend & Database Hardening**: Improve startup diagnostics for `.env` database credentials, add graceful fallback error responses when backend or proxy connections drop, and expand input validation across API routes.
* **Analytics & Workflow Enhancements**: Introduce service status filtering, turnaround-time summaries, and exportable maintenance history reports for service administrators.