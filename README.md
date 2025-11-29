# Short-flix 

A modern Netflix-style video platform for short clips built with Python serverless functions and React. This full-stack application features a beautiful, responsive UI with search and filtering capabilities, allowing users to browse, watch and favorite short video content.

## Tech Stack

- **Frontend:** React 19 with Vite, Tailwind CSS 4 for modern, responsive design
- **Backend:** Python serverless function (Vercel native) with BaseHTTPRequestHandler
- **Deployment:** Vercel monorepo with serverless API routes and static frontend
- **State Management:** React hooks (useState, useEffect)

## Project Structure

The project is deployed on Vercel. The backend is a Python serverless function (Vercel native) with BaseHTTPRequestHandler, while the frontend is a React SPA that communicates with the api.

## Improvements with More Time

Given additional development time, I would implement user authentication with JWT tokens, add a persistent database (PostgreSQL or MongoDB) for storing video metadata and user preferences, integrate video upload functionality with cloud storage, implement real-time commenting and social features, add video analytics and view tracking, create comprehensive unit and integration tests, optimize video streaming with CDN integration, implement advanced filtering with categories and personalized recommendations and use environment variables to manage API URLs for different environments (development, staging, production).

## Development Process

GitHub Copilot was mainly used to speed up development by generating boilerplate code and assisting with repetitive tasks. I initially set up the entire React + Vite environment and structured the Python backend myself. Copilot helped me build components more quickly and suggested possible UI patterns, but I personally refined the interface and improved the overall look and feel. I also implemented key features like the video player modal, search functionality and responsive layouts, making the development process smoother and more efficient. During deployment, Copilot assisted with troubleshooting Vercel configuration and migrating from FastAPI to native Python serverless functions.

## Features

- 🎥 Browse short video clips in a grid
- 🔍 Search videos by title
- 🏷️ Filter by tags (animation, action, adventure, etc.)
- ❤️ Like/favorite videos
- 📱 Fully responsive design
- 🎭 Modal video player with controls
- ✨ Modern UI with gradients and smooth animations

## API Endpoints

- `GET /api/shorts` - Fetch all videos (supports `?search=` and `?tag=` params)
- `POST /api/shorts/{id}/like` - Toggle like status
