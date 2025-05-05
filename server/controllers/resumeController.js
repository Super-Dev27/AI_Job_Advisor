import { parseResume } from '../services/resumeParserService.js';
import { analyzeResumeWithOpenAI } from '../services/openaiService.js';
import { v4 as uuidv4 } from 'uuid';
import { saveAnalysisToDatabase } from '../services/databaseService.js';

export const resumeController = {
  async analyzeResume(req, res) {
    try {
      // Check if file was uploaded
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      // Parse the resume file
      const resumeText = await parseResume(req.file.path, req.file.mimetype);
      
      // Send the parsed resume to OpenAI for analysis
      const analysis = await analyzeResumeWithOpenAI(resumeText);
      
      // Generate a unique ID for this analysis
      const analysisId = uuidv4();
      
      // Add ID to the response
      const response = {
        id: analysisId,
        ...analysis
      };
      
      // Save analysis to database
      try {
        await saveAnalysisToDatabase({
          id: analysisId,
          resumeText,
          fileName: req.file.originalname,
          analysis
        });
      } catch (dbError) {
        console.error('Error saving to database:', dbError);
        // Continue even if database save fails
      }
      
      // Return the analysis to the client
      return res.status(200).json(response);
    } catch (error) {
      console.error('Error in resume analysis:', error);
      return res.status(500).json({ error: 'Failed to analyze resume' });
    }
  }
};