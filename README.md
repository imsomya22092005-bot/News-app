# 📰 THE DAILY — News App

> News, beyond the headline.

🔗 **Live Demo:** https://news-app-weld-seven.vercel.app/

📂 **GitHub Repository:** https://github.com/imsomya22092005-bot/News-app

---

## About the Project

THE DAILY is a responsive news application built with React. It lets readers browse top headlines by category, search for stories, open article details, and save stories for later.

The application uses NewsAPI through a server-side API route so the API key is not exposed in client-side code.

## Features

- Browse top headlines by category
- Search for news by keyword
- Explore regional news topics
- Open individual story detail pages
- Save and remove bookmarked stories
- View publication date, publisher, image, and available article summary
- Follow a link to the original publisher
- Loading and error states
- Responsive navigation and layouts
- Periodic background refresh of category headlines

## Tech Stack

**Frontend:** React, JavaScript, HTML5, CSS3  
**Routing:** React Router  
**HTTP client:** Axios  
**Build tool:** Vite  
**News data:** NewsAPI  
**Server-side API route:** Vercel Functions  
**Deployment:** Vercel  
**Version control:** Git and GitHub

## Project Structure

```text
news-app/
├── api/
│   └── news.js
├── public/
│   ├── images.png
│   └── world-map.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── NewsItem.jsx
│   │   └── NewsList.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── NewsDetails.jsx
│   │   └── SavedStories.jsx
│   ├── services/
│   │   └── newsApi.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- A NewsAPI API key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/imsomya22092005-bot/News-app.git
   cd News-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure the API key.

   Add a `NEWS_API_KEY` environment variable in your local development/deployment environment. For Vercel, add it under the project's Environment Variables settings. Do not commit your API key or a real `.env` file.

4. Start the app locally with the Vercel development server so the `/api/news` serverless function is available:

   Install the Vercel CLI if it is not already installed:

   ```bash
   npm install -g vercel
   ```

   Then run:

   ```bash
   vercel dev
   ```

   The Vite command `npm run dev` starts the frontend only; it does not run the `api/news.js` serverless function. Use `vercel dev` when testing news requests locally.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite frontend development server (without the Vercel API function) |
| `vercel dev` | Run the frontend and the `/api/news` serverless function locally |
| `npm run build` | Build the production app |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## API Configuration

The frontend sends requests to the local `/api/news` route. The server-side handler in `api/news.js` forwards requests to NewsAPI using the `NEWS_API_KEY` environment variable.

## Deployment

The application is deployed on Vercel:

https://news-app-weld-seven.vercel.app/

## Author

**Somya Saloni**

- GitHub: https://github.com/imsomya22092005-bot
- LinkedIn: https://www.linkedin.com/in/somya-saloni-240b55432/
