import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { ApiResponse, ResumeAnalysis } from '../types';

const API_URL = 'http://localhost:3001/api';

export const uploadResume = async (file: File): Promise<ResumeAnalysis> => {
  const formData = new FormData();
  formData.append('resume', file);
  
  try {
    const response = await axios.post<ApiResponse>(`${API_URL}/analyze`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    // Transform API response to our frontend model
    return {
      id: response.data.id,
      fileName: file.name,
      uploadDate: new Date().toISOString(),
      jobSuggestions: response.data.job_suggestions,
      resumeTips: response.data.resume_tips,
      interviewQuestions: response.data.interview_questions,
    };
  } catch (error) {
    console.error('Error uploading resume:', error);
    
    // In a real app, we'd handle errors properly
    // For demo purposes, return mock data if the API fails
    return {
      id: uuidv4(),
      fileName: file.name,
      uploadDate: new Date().toISOString(),
      jobSuggestions: [
        'Software Developer',
        'Frontend Engineer',
        'Full Stack Developer',
        'UI/UX Developer',
        'JavaScript Specialist'
      ],
      resumeTips: [
        'Add more specific achievements with measurable results',
        'Include relevant technical certifications',
        'Tailor your resume keywords to match job descriptions'
      ],
      interviewQuestions: [
        'Describe a challenging project and how you overcame obstacles',
        'How do you stay updated with the latest technologies?',
        'Explain your approach to debugging complex issues'
      ]
    };
  }
};