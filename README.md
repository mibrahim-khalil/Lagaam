# Lagaam

Official website for Lagaam, built with a React frontend. The project includes pages for videos, documentaries, podcasts, Shorts, and information about Lagaam.


## Project Structure

```
Lagaam/
├── client/                      React frontend
│   ├── src/
│   │   ├── assets/              Logo and images
│   │   ├── components/
│   │   │   ├── layout/          Header, footer, and layout
│   │   │   ├── ui/              Reusable UI components
│   │   │   ├── video/           Video cards and rows
│   │   │   └── effects/         Background, intro, and 3D hero
│   │   ├── data/                Channel details and content data
│   │   ├── hooks/               React hooks, including YouTube data fetching
│   │   ├── lib/                 Helper functions
│   │   ├── pages/               Route pages
│   │   └── styles/              Global styles
│   ├── index.html
│   ├── vercel.json
│   └── package.json
├── server/                      Backend placeholder folders
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   └── tests/
├── .gitignore
└── package.json
```

## Frontend

The frontend uses React, Vite, and React Router. It includes:

A responsive header and footer
A 3D hero section
Video cards and a watch page with embedded previews
Pages for documentaries, podcasts, and Shorts
Live YouTube integration for channel statistics and video content

Some content, counters, links, and secondary pages may still use placeholder data while the integration is completed page by page.


## Run the client locally

```bash
cd client
npm install
npm run dev      # http://localhost:5180
```

Open the local URL shown in the terminal (typically http://localhost:5180/).

```bash
npm run dev
npm run build
```

## YouTube configuration
The YouTube Data API is used for subscriber counts and the video feed on the home page and related routes.

1 - Enable YouTube Data API v3 in Google Cloud.
2 - Obtain the channel ID and an API key.
3 - Create a file named client/.env.
4 - Add your values:

```bash
VITE_YOUTUBE_CHANNEL_ID=your_channel_id
VITE_YOUTUBE_API_KEY=your_api_key
```

5 - Restart the Vite development server after creating or changing .env.

The frontend reads these values with:

```bash
import.meta.env.VITE_YOUTUBE_CHANNEL_ID
import.meta.env.VITE_YOUTUBE_API_KEY
```

## Security
VITE_ variables are included in the frontend build and are visible to visitors. Never put private tokens or secrets in them. Restrict the browser API key in Google Cloud to the YouTube Data API and approved website referrers. Do not commit .env files.

The YouTube API is subject to quotas and rate limits. Some page content may still be static, and automatic classification of long-form videos versus Shorts is best-effort.

## Channel links

Social links and the contact email are configured in:

```bash
client/src/data/data.js
```

Update the CHANNEL object with verified Lagaam details as they become available. The subscribe button reads the YouTube URL from this object.

## Server
The server/ folder currently contains placeholder directories only. Express routes, MongoDB models, and backend features have not yet been implemented.



## Current status
This project is under active development. YouTube integration, remaining pages, social statistics, and placeholder content are being reviewed and updated incrementally.



