import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

let supabase = null;

// Only initialize if credentials are provided
if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

export async function saveAnalysisToDatabase(data) {
  // Skip if Supabase isn't configured
  if (!supabase) {
    console.log('Supabase not configured, skipping database save');
    return null;
  }
  
  try {
    // Format data for storage
    const entry = {
      id: data.id,
      file_name: data.fileName,
      resume_text: data.resumeText,
      job_suggestions: data.analysis.job_suggestions,
      resume_tips: data.analysis.resume_tips,
      interview_questions: data.analysis.interview_questions,
      created_at: new Date()
    };
    
    // Insert data into the 'resume_analyses' table
    const { data: result, error } = await supabase
      .from('resume_analyses')
      .insert(entry);
    
    if (error) {
      throw error;
    }
    
    return result;
  } catch (error) {
    console.error('Error saving to Supabase:', error);
    throw error;
  }
}

export async function getAnalysisHistory() {
  // Skip if Supabase isn't configured
  if (!supabase) {
    console.log('Supabase not configured, skipping get history');
    return [];
  }
  
  try {
    // Get all entries, sorted by most recent first
    const { data, error } = await supabase
      .from('resume_analyses')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      throw error;
    }
    
    return data || [];
  } catch (error) {
    console.error('Error fetching from Supabase:', error);
    return [];
  }
}

export async function getAnalysisById(id) {
  // Skip if Supabase isn't configured
  if (!supabase) {
    console.log('Supabase not configured, skipping get by id');
    return null;
  }
  
  try {
    // Get entry by ID
    const { data, error } = await supabase
      .from('resume_analyses')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      throw error;
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching from Supabase:', error);
    return null;
  }
}