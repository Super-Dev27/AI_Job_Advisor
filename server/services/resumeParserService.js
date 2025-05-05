import fs from 'fs/promises';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';

export async function parseResume(filePath, mimeType) {
  try {
    // Read the file
    const fileBuffer = await fs.readFile(filePath);
    
    // Parse based on file type
    if (mimeType === 'application/pdf') {
      return await parsePDF(fileBuffer);
    } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      return await parseDOCX(fileBuffer);
    } else {
      throw new Error('Unsupported file format');
    }
  } catch (error) {
    console.error('Error parsing resume:', error);
    throw error;
  } finally {
    // Clean up - delete the file after parsing
    try {
      await fs.unlink(filePath);
    } catch (unlinkError) {
      console.error('Error deleting file:', unlinkError);
    }
  }
}

async function parsePDF(fileBuffer) {
  try {
    const pdfData = await pdf(fileBuffer);
    return pdfData.text;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw error;
  }
}

async function parseDOCX(fileBuffer) {
  try {
    const result = await mammoth.extractRawText({ buffer: fileBuffer });
    return result.value;
  } catch (error) {
    console.error('Error parsing DOCX:', error);
    throw error;
  }
}