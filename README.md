# AI Job Advisor Portal

A full stack web application that analyzes resumes using AI to provide job role suggestions, resume improvement tips, and interview preparation questions.

## Features

- **Resume Upload**: Support for PDF and DOCX files
- **AI Analysis**: Intelligent parsing and analysis using OpenAI GPT-4
- **Personalized Recommendations**: 
  - Top 5 job role suggestions matching the candidate's profile
  - 3 resume improvement tips
  - Interview questions based on experience
- **History Tracking**: Store previous analysis results

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- React Router
- Axios for API requests
- React Dropzone for file uploads

### Backend
- Node.js with Express
- Multer for file handling
- PDF Parse and Mammoth for document parsing
- OpenAI API integration

### Database
- Supabase (PostgreSQL)

## Getting Started

### Prerequisites
- Node.js 16+
- OpenAI API key
- Supabase account (optional)

### Setup Instructions

1. Clone the repository

2. Install dependencies
```
npm install
```

3. Set up environment variables
```
cp .env.example .env
```
Then edit the `.env` file with your API keys.

4. Start the development server
```
npm run dev:full
```

## Supabase Setup

If you're using Supabase:

1. Create a new Supabase project
2. Use the migration file in `supabase/migrations` to create the required table
3. Add your Supabase URL and anon key to the `.env` file

## Usage

1. Visit the application in your browser
2. Upload your resume (PDF or DOCX)
3. Wait for the AI analysis to complete
4. View your personalized job recommendations, resume tips, and interview questions

## Project Structure

```
├── server/              # Backend code
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── uploads/         # Temporary file storage
│   └── index.js         # Server entry point
│
├── src/                 # Frontend code
│   ├── components/      # Reusable UI components
│   ├── context/         # React context providers
│   ├── pages/           # Page components
│   ├── services/        # API client
│   └── types/           # TypeScript interfaces
│
├── supabase/            # Supabase migrations
├── .env                 # Environment variables
└── README.md            # Project documentation
```

## Future Enhancements

- User authentication
- More detailed AI analysis
- PDF report generation
- Job search integration
- Resume builder with AI suggestions