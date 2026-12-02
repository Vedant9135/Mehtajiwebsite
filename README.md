# Mahetaji Landing Page

A modern landing page for **Mahetaji**, an AI-powered accounting software.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Routing & Motion:** React Router, Framer Motion, Lucide React
- **Backend & Hosting:** Firebase (Hosting, Firestore, Storage)

## Prerequisites

- Node.js (v18+ recommended)
- Firebase CLI (for deployment)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` (or `.env.local`) and fill in your Firebase credentials:
   ```bash
   cp .env.example .env
   ```
   Required variables:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

3. **Run locally:**
   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Build and deploy to Firebase Hosting |
