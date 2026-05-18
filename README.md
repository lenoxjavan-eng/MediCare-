# Medicare React App

A React-based Medicare application with routing, authentication, Firestore persistence, responsive UI, and GitHub Actions CI/CD.

## Features
- React Router navigation
- Google social sign-in plus email/password auth
- Firestore persistence for appointment and contact data
- Fully responsive layout for mobile/tablet/desktop
- GitHub Actions workflows for CI and deploy
- Vitest coverage threshold configured
- Semantic version `1.0.0`

## Setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and add Firebase config values
3. Start development: `npm run dev`
4. Run tests: `npm run test:ci`

## Release
- Bump patch release: `npm run release`

## GitHub Actions
- `ci.yml` runs tests and build on push
- `deploy.yml` builds and deploys to `gh-pages` branch when the workflow is triggered manually or on push to `main`
