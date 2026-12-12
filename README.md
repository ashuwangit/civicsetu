# CivicSetu

A MERN web application that digitises ward-level Darta/Chalani workflows and public service delivery in Nepal.
BSc (Hons) Information Technology, Final Year Project, University of Wolverhampton.

## Structure
- `client/` React (Vite) app for citizens and ward staff
- `server/` Express + MongoDB API
- `docs/` proposal and design documents (SRS, use cases, ERD, schema, DFDs)

## Run locally
1. `cd server && cp .env.example .env` then fill in the values
2. `npm install && npm run dev`
3. In another terminal: `cd client && npm install && npm run dev`

## Workflow
GitHub Flow: one branch per feature, merged into `main` through a pull request.
