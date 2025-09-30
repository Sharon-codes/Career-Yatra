import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import BasicInfo from './profile/BasicInfo';
import DepartmentSpecific from './profile/DepartmentSpecific';
import SkillsAndExpertise from './profile/SkillsAndExpertise';
import DocumentsAndLinks from './profile/DocumentsAndLinks';

function StudentProfile() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Info
    name: '',
    email: '',
    mentorName: '',
    collegeId: '',
    year: '',
    department: '',
    
    // Department Specific (AI/ML, CSE, ECE)
    linkedinLink: '',
    githubLink: '',
    hackerrankLink: '',
    hackerrankAchievements: '',
    leetcodeLink: '',
    leetcodeAchievements: '',
    internships: '',
    projects: '',
    openSourceContributions: '',
    certifications: '',
    research: '',
    publications: '',
    bookChapters: '',
    hackathonWins: '',
    capstoneProject: '',
    keyAchievements: '',
    
    // BioTech Specific
    researchBioTech: '',
    conferences: '',
    competitionsWon: '',
    publishedResearch: '',
    internshipBioTech: '',
    
    // Skills
    skills: [],
    
    // Documents
    resume: null,
    additionalDocuments: []
  });

  const { user } = useAuth();
  const totalSteps = 4;

  useEffect(() => {
    if (user?.user_metadata) {
      setFormData(prev => ({
        ...prev,
        name: user.user_metadata.name || '',
        email: user.email || '',
        mentorName: user.user_metadata.mentor_name || '',
        collegeId: user.user_metadata.college_id || '',
        year: user.user_metadata.year || '',
        department: user.user_metadata.department || ''
      }));
    }
  }, [user]);

  const updateFormData = (newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfo
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
          />
        );
      case 2:
        return (
          <DepartmentSpecific
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        );
      case 3:
        return (
          <SkillsAndExpertise
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        );
      case 4:
        return (
          <DocumentsAndLinks
            formData={formData}
            updateFormData={updateFormData}
            prevStep={prevStep}
          />
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return 'Basic Information';
      case 2:
        return 'Professional Details';
      case 3:
        return 'Skills & Expertise';
      case 4:
        return 'Documents & Links';
      default:
        return '';
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff8c42 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Animation */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 80%, rgba(255, 107, 53, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(247, 147, 30, 0.2) 0%, transparent 50%)
        `,
        animation: 'float 6s ease-in-out infinite'
      }} />
      
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        padding: '1.5rem 0',
        position: 'relative',
        zIndex: 1
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img 
                src="/image.png" 
                alt="Career Yatra Logo" 
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)'
                }}
              />
              <h1 style={{
                fontSize: '1.75rem',
                fontWeight: '800',
                color: '#ff6b35',
                fontFamily: 'var(--font-heading)',
                textShadow: '0 2px 4px rgba(255, 107, 53, 0.3)'
              }}>
                Career Yatra
              </h1>
            </div>
            <a 
              href="/student/dashboard" 
              style={{
                padding: '0.75rem 1.5rem',
                background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: 'var(--radius-lg)',
                fontWeight: '600',
                fontSize: '0.95rem',
                transition: 'all var(--transition)',
                boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.3)';
              }}
            >
              <span>←</span> Back to Dashboard
            </a>
          </div>
        </div>
      </header>

      <div className="container" style={{ padding: '2rem 0', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Progress Bar */}
          <div className="card animate-slide-up" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            padding: '2.5rem',
            borderRadius: 'var(--radius-2xl)',
            marginBottom: '2rem'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: '#ff6b35',
                marginBottom: '0.75rem',
                fontFamily: 'var(--font-heading)',
                textShadow: '0 2px 4px rgba(255, 107, 53, 0.3)'
              }}>
                {getStepTitle()}
              </h2>
              <p style={{ 
                color: 'var(--gray-600)',
                fontSize: '1.1rem',
                fontWeight: '500'
              }}>
                Step {currentStep} of {totalSteps}
              </p>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              {Array.from({ length: totalSteps }, (_, index) => (
                <div key={index} style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: index + 1 <= currentStep 
                      ? 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' 
                      : 'rgba(255, 255, 255, 0.9)',
                    color: index + 1 <= currentStep ? 'white' : '#ff6b35',
                    border: index + 1 <= currentStep 
                      ? 'none' 
                      : '2px solid #ff6b35',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '1.1rem',
                    marginRight: '0.5rem',
                    boxShadow: index + 1 <= currentStep 
                      ? '0 8px 25px rgba(255, 107, 53, 0.3)' 
                      : '0 4px 15px rgba(255, 107, 53, 0.2)',
                    transition: 'all var(--transition)'
                  }}>
                    {index + 1}
                  </div>
                  {index < totalSteps - 1 && (
                    <div style={{
                      flex: 1,
                      height: '3px',
                      background: index + 1 < currentStep 
                        ? 'linear-gradient(90deg, #ff6b35 0%, #f7931e 100%)' 
                        : 'rgba(255, 107, 53, 0.3)',
                      marginRight: '0.5rem',
                      borderRadius: 'var(--radius-full)',
                      transition: 'all var(--transition)'
                    }} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="card animate-slide-up" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            padding: '3rem',
            borderRadius: 'var(--radius-2xl)'
          }}>
            {renderStep()}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
}

export default StudentProfile;
