# Pet Care Next.js

A Next.js single-page website for a pet grooming and care shop. It presents the shop brand, services, package pricing, environment gallery, customer reviews, location details, and a booking form.

## Features

- Brand homepage with a booking call to action
- Service sections for pet bathing, grooming, coat care, and cat-friendly care
- Package pricing and care process overview
- Shop environment carousel
- Location, phone number, and business hours
- Frontend booking form with submit feedback

## Tech Stack

- Next.js 15
- React 19
- Global CSS styles
- Static SVG assets

## Getting Started

Install dependencies and start the development server:

    npm install
    npm run dev

Open the app in your browser:

    http://localhost:3000

## Scripts

    npm run dev      # Start the development server
    npm run build    # Build for production
    npm run start    # Start the production server

## Project Structure

    pet_care/
    +-- app/
    |   +-- globals.css      # Global styles
    |   +-- home-page.jsx    # Main homepage component
    |   +-- layout.jsx       # App layout and metadata
    |   +-- page.jsx         # Route entry
    +-- public/
    |   +-- assets/          # Shop environment and map SVG assets
    +-- next.config.js
    +-- package.json
    +-- package-lock.json

## Deployment

This project can be deployed to Vercel, Netlify, or any platform that supports Next.js.

Recommended flow:

1. Push the repository to GitHub.
2. Import the repository in the deployment platform.
3. Use npm run build as the build command.
4. Let the platform handle the Next.js output.

## Repository

GitHub: https://github.com/bubbleyang111/pat_care.git
