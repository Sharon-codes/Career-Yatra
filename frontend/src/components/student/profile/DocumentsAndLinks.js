import React, { useState } from 'react';

function DocumentsAndLinks({ formData, updateFormData, prevStep }) {
  const [resumeFile, setResumeFile] = useState(null);
  const [additionalFiles, setAdditionalFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setResumeFile(file);
      updateFormData({ resume: file });
    } else {
      alert('Please upload a PDF file for your resume.');
    }
  };

  const handleAdditionalFileChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => 
      file.type === 'application/pdf' || 
      file.type.startsWith('image/') ||
      file.type === 'application/msword' ||
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    
    if (validFiles.length !== files.length) {
      alert('Please upload only PDF, Word documents, or image files.');
    }
    
    setAdditionalFiles(prev => [...prev, ...validFiles]);
    updateFormData({ additionalDocuments: [...formData.additionalDocuments, ...validFiles] });
  };

  const removeAdditionalFile = (index) => {
    const newFiles = additionalFiles.filter((_, i) => i !== index);
    setAdditionalFiles(newFiles);
    updateFormData({ additionalDocuments: newFiles });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Save profile data to localStorage
      const profileData = {
        ...formData,
        resume: resumeFile,
        additionalDocuments: additionalFiles,
        completed_at: new Date().toISOString()
      };

      // Save to localStorage
      localStorage.setItem('student_profile_' + formData.collegeId, JSON.stringify(profileData));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      alert('Profile completed successfully! Redirecting to dashboard...');
      // Redirect to dashboard
      window.location.href = '/student/dashboard';
    } catch (error) {
      alert('Error saving profile. Please try again.');
    }
    
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="text-center mb-3">
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'var(--dark-gray)',
          marginBottom: '0.5rem'
        }}>
          Documents & Final Details
        </h3>
        <p style={{ color: 'var(--secondary-gray)' }}>
          Upload your resume and any additional documents
        </p>
      </div>

      <div className="form-group">
        <label className="form-label">Resume/CV *</label>
        <div style={{
          border: '2px dashed var(--border-gray)',
          borderRadius: '0.5rem',
          padding: '2rem',
          textAlign: 'center',
          backgroundColor: 'var(--light-gray)',
          marginBottom: '1rem'
        }}>
          <input
            type="file"
            accept=".pdf"
            onChange={handleResumeChange}
            style={{ display: 'none' }}
            id="resume-upload"
          />
          <label
            htmlFor="resume-upload"
            style={{
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <div style={{ fontSize: '2rem' }}>📄</div>
            <div style={{ fontWeight: '600', color: 'var(--dark-gray)' }}>
              {resumeFile ? resumeFile.name : 'Click to upload your resume'}
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--secondary-gray)' }}>
              PDF format only (Max 10MB)
            </div>
          </label>
        </div>
        {resumeFile && (
          <div style={{
            backgroundColor: '#f0f9ff',
            border: '1px solid #0ea5e9',
            borderRadius: '0.5rem',
            padding: '0.75rem',
            color: '#0c4a6e',
            fontSize: '0.9rem'
          }}>
            ✓ Resume uploaded successfully
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Additional Documents (Optional)</label>
        <div style={{
          border: '2px dashed var(--border-gray)',
          borderRadius: '0.5rem',
          padding: '2rem',
          textAlign: 'center',
          backgroundColor: 'var(--light-gray)',
          marginBottom: '1rem'
        }}>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={handleAdditionalFileChange}
            multiple
            style={{ display: 'none' }}
            id="additional-upload"
          />
          <label
            htmlFor="additional-upload"
            style={{
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <div style={{ fontSize: '2rem' }}>📁</div>
            <div style={{ fontWeight: '600', color: 'var(--dark-gray)' }}>
              Upload additional documents
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--secondary-gray)' }}>
              PDF, Word docs, or images (Max 10MB each)
            </div>
          </label>
        </div>
        
        {additionalFiles.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <div style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'var(--dark-gray)' }}>
              Uploaded Files:
            </div>
            {additionalFiles.map((file, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: 'var(--primary-white)',
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: '1px solid var(--border-gray)',
                  marginBottom: '0.5rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>
                    {file.type.startsWith('image/') ? '🖼️' : '📄'}
                  </span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--dark-gray)' }}>
                    {file.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeAdditionalFile(index)}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#dc2626',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    padding: '0.25rem'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Portfolio Website (Optional)</label>
        <input
          type="url"
          className="form-input"
          placeholder="https://yourportfolio.com"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Personal Statement (Optional)</label>
        <textarea
          className="form-textarea"
          placeholder="Write a brief personal statement about yourself, your goals, and what makes you unique as a candidate"
          style={{ minHeight: '150px' }}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Availability for Internships</label>
        <select className="form-select">
          <option value="">Select your availability</option>
          <option value="immediate">Immediately available</option>
          <option value="next-semester">Available from next semester</option>
          <option value="summer-2024">Available for summer 2024</option>
          <option value="flexible">Flexible timing</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Preferred Location</label>
        <select className="form-select">
          <option value="">Select preferred location</option>
          <option value="remote">Remote work</option>
          <option value="hybrid">Hybrid (remote + office)</option>
          <option value="on-site">On-site work</option>
          <option value="flexible">Flexible</option>
        </select>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        <button type="button" onClick={prevStep} className="btn btn-secondary">
          ← Back: Skills & Expertise
        </button>
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={!resumeFile || loading}
        >
          {loading ? 'Completing Profile...' : 'Complete Profile ✓'}
        </button>
      </div>
    </form>
  );
}

export default DocumentsAndLinks;
