# Construction Work Journal - Full Stack Application

A full-stack application for managing construction work logs.

## Tech Stack
- **Frontend:** React, HeroUI (formerly NextUI), Tailwind CSS, Vite.
- **Backend:** NestJS, TypeORM, PostgreSQL, Swagger.
- **Tools:** Docker, Docker Compose, TypeScript.

## Project Structure
- `/backend`: NestJS API.
- `/frontend`: React application.
- `docker-compose.yml`: Local orchestra settings.

## Getting Started

### Prerequisites
- Docker & Docker Compose

### Run the App
```bash
docker-compose up --build
```

### Accessing the App
- **Frontend:** http://localhost:80
- **API Documentation (Swagger):** http://localhost:3000/api

## Features
- CRUD for work records.
- Automatic seeding of work types.
- Sorting by date.
- Real-time volume unit display.
- Responsive design.
