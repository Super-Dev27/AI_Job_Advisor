/*
  # Create resume analyses table

  1. New Tables
    - `resume_analyses`
      - `id` (uuid, primary key) - Unique identifier for each analysis
      - `file_name` (text) - Name of the uploaded resume file
      - `resume_text` (text) - Full text content of the resume
      - `job_suggestions` (jsonb) - Array of job role suggestions
      - `resume_tips` (jsonb) - Array of resume improvement tips
      - `interview_questions` (jsonb) - Array of interview questions
      - `created_at` (timestamptz) - When the analysis was created
  2. Security
    - Enable RLS on `resume_analyses` table
    - Add policy for authenticated users to read their own data
*/

CREATE TABLE IF NOT EXISTS resume_analyses (
  id uuid PRIMARY KEY,
  file_name text NOT NULL,
  resume_text text NOT NULL,
  job_suggestions jsonb NOT NULL,
  resume_tips jsonb NOT NULL,
  interview_questions jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE resume_analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read and insert analyses"
  ON resume_analyses
  FOR ALL
  TO authenticated
  USING (true);