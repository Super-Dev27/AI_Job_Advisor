import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, X } from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { uploadResume } from '../services/api';
import { useNavigate } from 'react-router-dom';

const UploadForm: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { setLoading, setCurrentAnalysis, addToHistory } = useResume();
  const navigate = useNavigate();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    
    // Check if any files were uploaded
    if (acceptedFiles.length === 0) {
      return;
    }
    
    const selectedFile = acceptedFiles[0];
    
    // Check file type
    const fileType = selectedFile.type;
    if (
      fileType !== 'application/pdf' && 
      fileType !== 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      setError('Only PDF and DOCX files are supported');
      return;
    }
    
    // Check file size (5MB limit)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size exceeds 5MB limit');
      return;
    }
    
    setFile(selectedFile);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file to upload');
      return;
    }
    
    try {
      setLoading(true);
      const result = await uploadResume(file);
      
      setCurrentAnalysis(result);
      addToHistory(result);
      navigate(`/results/${result.id}`);
    } catch (error) {
      console.error('Error uploading resume:', error);
      setError('An error occurred while processing your resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div
        {...getRootProps()}
        className={`p-8 border-2 border-dashed rounded-lg transition-colors ${
          isDragActive 
            ? 'border-blue-500 bg-blue-50' 
            : file 
              ? 'border-green-500 bg-green-50' 
              : 'border-gray-300 hover:border-blue-400'
        } cursor-pointer`}
      >
        <input {...getInputProps()} />
        
        {file ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <File size={24} className="text-green-600" />
              <span className="font-medium">{file.name}</span>
            </div>
            <button 
              type="button" 
              onClick={(e) => {
                e.stopPropagation();
                removeFile();
              }}
              className="text-gray-500 hover:text-red-500 transition"
            >
              <X size={20} />
            </button>
          </div>
        ) : (
          <div className="text-center">
            <UploadCloud size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-lg mb-2">
              {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume here'}
            </p>
            <p className="text-sm text-gray-500 mb-4">or click to browse files</p>
            <p className="text-xs text-gray-400">Supports PDF, DOCX (Max 5MB)</p>
          </div>
        )}
      </div>
      
      {error && (
        <div className="mt-2 p-2 bg-red-100 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      
      <button
        type="submit"
        disabled={!file}
        className={`mt-4 w-full py-3 px-4 rounded-md font-medium transition ${
          file
            ? 'bg-blue-700 text-white hover:bg-blue-800 shadow-md'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        Analyze Resume
      </button>
    </form>
  );
};

export default UploadForm;