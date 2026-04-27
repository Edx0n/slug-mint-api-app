# Slug Mint API

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white) ![badge1](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white) ![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

## Overview
An SEO-friendly slug generator API that handles diacritic stripping, lowercase conversion, kebab-casing, and collision prevention.

## Features
- Automatic slug generation from arbitrary text.
- Collision avoidance (numeric suffixing).
- Reserved word filtering.
- In-memory persistence.

## Tech Stack
- TypeScript, Express, Zod.

## Getting Started
1. `npm install`
2. `npm run dev`

## API Reference
| Method | Path | Description |
| :--- | :--- | :--- |
| GET | /api/slugs | List all slugs |
| POST | /api/slugs | Generate new slug |
| GET | /api/slugs/:id | Get specific slug |
| PUT | /api/slugs/:id | Regenerate slug |
| DELETE | /api/slugs/:id | Remove entry |

## Project Structure
- src/routes (Endpoints)
- src/services (Logic)
- src/store (Memory)
- src/schemas (Validation)

## Available Scripts
- `dev`: Run with hot reload
- `build`: Compile TS
- `start`: Run production build

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)