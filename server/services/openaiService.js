import { OpenAI } from 'openai';

// Initialize OpenAI client
// In a real app, you'd get this from environment variables
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-your-api-key-here',
});

export async function analyzeResumeWithOpenAI(resumeText) {
  try {
    // Define the prompt
    const prompt = `
      You are a professional career advisor.

      Analyze the following resume text and do the following:

      1. Suggest 5 job roles that are the best fit based on the resume.
      2. List 3 ways the candidate can improve their resume.
      3. Generate 3 interview questions they should prepare for.

      Resume:
      ${resumeText}

      Respond in this format:
      {
        "job_suggestions": [...],
        "resume_tips": [...],
        "interview_questions": [...]
      }
    `;

    // For demo purposes, return mock data if OpenAI key isn't set
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'sk-your-api-key-here') {
      console.log('Using mock data (no OpenAI API key provided)');
      return getMockAnalysis(resumeText);
    }

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-4', // Or another model like 'gpt-3.5-turbo'
      temperature: 0.7,
      max_tokens: 1000,
    });

    // Parse and return the analysis
    try {
      const content = completion.choices[0].message.content.trim();
      return JSON.parse(content);
    } catch (parseError) {
      console.error('Error parsing OpenAI response:', parseError);
      return getMockAnalysis(resumeText);
    }
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    // Fallback to mock data if API call fails
    return getMockAnalysis(resumeText);
  }
}

// Mock analysis function for demo/development
function getMockAnalysis(resumeText) {
  // Extract some basic info to personalize mock results
  const hasJavaScript = resumeText.toLowerCase().includes('javascript');
  const hasReact = resumeText.toLowerCase().includes('react');
  const hasManagement = resumeText.toLowerCase().includes('manage');
  
  return {
    job_suggestions: [
      hasReact ? 'React Developer' : 'Frontend Developer',
      hasJavaScript ? 'JavaScript Engineer' : 'Web Developer',
      'Full Stack Developer',
      hasManagement ? 'Technical Team Lead' : 'Software Engineer',
      'UI/UX Developer'
    ],
    resume_tips: [
      'Add more quantifiable achievements with specific metrics and results',
      'Include relevant technical certifications and continuous learning activities',
      'Tailor your skills section to match the specific job descriptions you're applying for'
    ],
    interview_questions: [
      'Can you describe a challenging project you worked on and how you overcame the obstacles?',
      `How do you stay updated with the latest trends in ${hasReact ? 'React and' : ''} web development?`,
      'Tell me about your approach to debugging complex technical issues'
    ]
  };
}