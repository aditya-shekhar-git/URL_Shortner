# URL Shortener

A simple URL shortening application built with Node.js, Express, MongoDB, and EJS.

## Features

- Create short URLs from long links
- Redirect short URLs to the original destination
- Track visit history for each short URL
- User signup/login
- Authenticated dashboard for managing URLs

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- Cookie-based authentication

## Project Structure

- `controllers/` - Request handlers for URLs and users
- `middlewares/` - Authentication middleware
- `models/` - Mongoose schemas
- `routes/` - Express routes
- `service/` - Auth service helpers
- `views/` - EJS templates

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Make sure MongoDB is running locally on port `27017`

## Run the Application

```bash
npm start
```

The app will start on:

```bash
http://localhost:8001
```

## Environment

The app uses:

```text
mongodb://localhost:27017/short-url
```

If MongoDB is not running, the app will show a database connection error.

## Usage

1. Open the app in your browser
2. Sign up or log in
3. Enter a long URL to generate a short one
4. Use the generated short link to redirect to the original URL

## Notes

- The app uses `nodemon` for auto-restarting during development
- Authentication is handled using cookies and an in-memory session map
