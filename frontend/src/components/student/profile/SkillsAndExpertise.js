import React, { useState } from 'react';

function SkillsAndExpertise({ formData, updateFormData, nextStep, prevStep }) {
  const [skillInput, setSkillInput] = useState('');
  const [experienceInput, setExperienceInput] = useState('');

  const techSkills = [
    'Python', 'Java', 'JavaScript', 'C++', 'C#', 'Go', 'Rust', 'Swift', 'Kotlin',
    'React', 'Angular', 'Vue.js', 'Node.js', 'Express.js', 'Django', 'Flask', 'Spring Boot',
    'HTML/CSS', 'Bootstrap', 'Tailwind CSS', 'Material-UI',
    'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite',
    'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
    'Git', 'GitHub', 'GitLab', 'Bitbucket',
    'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn',
    'Data Analysis', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn',
    'Mobile Development', 'iOS Development', 'Android Development', 'React Native', 'Flutter',
    'Cybersecurity', 'Ethical Hacking', 'Network Security',
    'DevOps', 'CI/CD', 'Jenkins', 'Travis CI', 'GitHub Actions',
    'Blockchain', 'Solidity', 'Web3', 'Ethereum'
  ];

  const bioTechSkills = [
    'Molecular Biology', 'Cell Culture', 'PCR', 'Gel Electrophoresis',
    'Protein Purification', 'Enzyme Kinetics', 'Bioinformatics',
    'DNA Sequencing', 'Gene Cloning', 'CRISPR', 'Western Blotting',
    'ELISA', 'Flow Cytometry', 'Microscopy', 'Immunohistochemistry',
    'Biostatistics', 'R Programming', 'Python for Biology', 'BLAST',
    'Phylogenetics', 'Drug Discovery', 'Pharmacology', 'Toxicology',
    'Biochemistry', 'Microbiology', 'Immunology', 'Virology',
    'Genetic Engineering', 'Synthetic Biology', 'Biomaterials',
    'Tissue Engineering', 'Regenerative Medicine', 'Nanotechnology',
    'Clinical Research', 'Regulatory Affairs', 'Quality Control',
    'Biomanufacturing', 'Fermentation Technology', 'Downstream Processing'
  ];

  const experienceLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  const availableSkills = ['AI/ML', 'CSE', 'ECE'].includes(formData.department) ? techSkills : bioTechSkills;

  const addSkill = () => {
    if (skillInput && experienceInput && !formData.skills.find(s => s.skill === skillInput)) {
      const newSkills = [...formData.skills, { skill: skillInput, experience: experienceInput }];
      updateFormData({ skills: newSkills });
      setSkillInput('');
      setExperienceInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    const newSkills = formData.skills.filter(s => s.skill !== skillToRemove);
    updateFormData({ skills: newSkills });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="text-center mb-6">
        <div style={{
          width: '64px',
          height: '64px',
          background: 'var(--primary-gradient)',
          borderRadius: 'var(--radius-2xl)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
          fontSize: '1.5rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          🚀
        </div>
        <h3 style={{
          fontSize: '2rem',
          fontWeight: '800',
          background: 'var(--primary-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem',
          fontFamily: 'var(--font-heading)'
        }}>
          Skills & Expertise
        </h3>
        <p style={{ 
          color: 'var(--gray-600)',
          fontSize: '1.1rem',
          fontWeight: '500'
        }}>
          Add your technical skills and proficiency levels (Minimum 5 skills required)
        </p>
      </div>

      <div className="form-group">
        <label className="form-label">
          <span style={{ marginRight: '0.5rem' }}>⚡</span>
          Add Skills *
        </label>
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          marginBottom: '1.5rem',
          flexWrap: 'wrap'
        }}>
          <select
            className="form-select"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            style={{ 
              flex: '1',
              minWidth: '200px',
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)'
            }}
          >
            <option value="">Select a skill</option>
            {availableSkills.map(skill => (
              <option key={skill} value={skill}>{skill}</option>
            ))}
          </select>
          
          <select
            className="form-select"
            value={experienceInput}
            onChange={(e) => setExperienceInput(e.target.value)}
            style={{ 
              flex: '1',
              minWidth: '180px',
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)'
            }}
          >
            <option value="">Experience Level</option>
            {experienceLevels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
          
          <button
            type="button"
            onClick={addSkill}
            className="btn btn-primary"
            style={{ 
              padding: '0.75rem 1.5rem',
              minWidth: '120px',
              fontSize: '0.875rem',
              fontWeight: '700'
            }}
          >
            <span style={{ marginRight: '0.5rem' }}>➕</span>
            Add Skill
          </button>
        </div>
      </div>

      {formData.skills.length > 0 && (
        <div className="form-group">
          <label className="form-label">
            <span style={{ marginRight: '0.5rem' }}>🎯</span>
            Your Skills ({formData.skills.length}/5 minimum)
          </label>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem'
          }}>
            {formData.skills.map((skill, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px solid rgba(226, 232, 240, 0.5)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all var(--transition)',
                  animationDelay: `${index * 0.1}s`
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div>
                  <div style={{ 
                    fontWeight: '700', 
                    color: 'var(--gray-900)',
                    fontSize: '1rem',
                    marginBottom: '0.25rem'
                  }}>
                    {skill.skill}
                  </div>
                  <div style={{ 
                    fontSize: '0.875rem', 
                    color: 'var(--gray-600)',
                    fontWeight: '500'
                  }}>
                    {skill.experience} Level
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeSkill(skill.skill)}
                  style={{
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    padding: '0.5rem',
                    borderRadius: 'var(--radius)',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all var(--transition)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                    e.target.style.boxShadow = 'var(--shadow-md)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = 'var(--shadow-sm)';
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="form-group">
        <label className="form-label">
          <span style={{ marginRight: '0.5rem' }}>🔧</span>
          Additional Skills (Optional)
        </label>
        <textarea
          className="form-textarea"
          placeholder="Add any other skills, tools, or technologies not listed above..."
          value={formData.additionalSkills || ''}
          onChange={(e) => updateFormData({ additionalSkills: e.target.value })}
          style={{ 
            minHeight: '120px',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)'
          }}
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          <span style={{ marginRight: '0.5rem' }}>🎯</span>
          Areas of Interest (Optional)
        </label>
        <textarea
          className="form-textarea"
          placeholder="What areas are you most interested in for your career? What would you like to learn more about?"
          style={{ 
            minHeight: '120px',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)'
          }}
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          <span style={{ marginRight: '0.5rem' }}>🚀</span>
          Career Goals (Optional)
        </label>
        <textarea
          className="form-textarea"
          placeholder="Describe your short-term and long-term career goals..."
          style={{ 
            minHeight: '120px',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)'
          }}
        />
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        marginTop: '2rem',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <button 
          type="button" 
          onClick={prevStep} 
          className="btn btn-secondary"
          style={{
            padding: '1rem 2rem',
            fontSize: '1rem',
            fontWeight: '600',
            minWidth: '200px'
          }}
        >
          <span style={{ marginRight: '0.5rem' }}>←</span>
          Back: Professional Details
        </button>
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={formData.skills.length < 5}
          style={{
            padding: '1rem 2rem',
            fontSize: '1rem',
            fontWeight: '700',
            minWidth: '200px',
            opacity: formData.skills.length < 5 ? 0.6 : 1,
            cursor: formData.skills.length < 5 ? 'not-allowed' : 'pointer'
          }}
        >
          Next: Documents & Links
          <span style={{ marginLeft: '0.5rem' }}>→</span>
        </button>
      </div>
      
      {formData.skills.length < 5 && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid #f59e0b',
          textAlign: 'center'
        }}>
          <p style={{
            margin: 0,
            color: '#92400e',
            fontWeight: '600',
            fontSize: '0.875rem'
          }}>
            ⚠️ Please add at least 5 skills to continue
          </p>
        </div>
      )}
    </form>
  );
}

export default SkillsAndExpertise;
