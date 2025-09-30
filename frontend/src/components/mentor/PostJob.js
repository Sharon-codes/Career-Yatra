import React, { useState } from 'react';

function PostJob() {
  const [formData, setFormData] = useState({
    jobType: '',
    companyName: '',
    positionName: '',
    jobDescription: '',
    stipend: '',
    location: '',
    workMode: '',
    duration: '',
    applyLastDate: '',
    skillsRequired: [],
    cgpaRequired: '',
    priorExperience: '',
    department: '',
    year: '',
    additionalRequirements: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const skillOptions = [
    'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'SQL', 'MongoDB',
    'AWS', 'Docker', 'Git', 'Machine Learning', 'Data Science', 'UI/UX',
    'Mobile Development', 'DevOps', 'Cybersecurity', 'Blockchain',
    'TypeScript', 'Vue.js', 'Angular', 'Express.js', 'Django', 'Flask',
    'Spring Boot', 'Laravel', 'PHP', 'C++', 'C#', '.NET', 'Go', 'Rust',
    'Swift', 'Kotlin', 'React Native', 'Flutter', 'Xamarin', 'Ionic',
    'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'Firebase', 'Supabase',
    'GraphQL', 'REST API', 'Microservices', 'Kubernetes', 'Jenkins', 'CI/CD',
    'Terraform', 'Ansible', 'Linux', 'Windows Server', 'Nginx', 'Apache',
    'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib',
    'Tableau', 'Power BI', 'Excel', 'R', 'SAS', 'SPSS', 'Jupyter',
    'Figma', 'Adobe XD', 'Sketch', 'InVision', 'Zeplin', 'Canva',
    'Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'Blender',
    'Unity', 'Unreal Engine', 'Game Development', 'AR/VR', 'IoT',
    'Embedded Systems', 'Raspberry Pi', 'Arduino', 'Microcontrollers',
    'Network Security', 'Ethical Hacking', 'Penetration Testing', 'OWASP',
    'Cryptography', 'Digital Forensics', 'Incident Response', 'Compliance',
    'Agile', 'Scrum', 'Kanban', 'JIRA', 'Confluence', 'Slack', 'Trello',
    'Project Management', 'Leadership', 'Communication', 'Problem Solving',
    'Analytical Thinking', 'Team Collaboration', 'Time Management',
    'Presentation Skills', 'Technical Writing', 'Documentation'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      skillsRequired: prev.skillsRequired.includes(skill)
        ? prev.skillsRequired.filter(s => s !== skill)
        : [...prev.skillsRequired, skill]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Job posted successfully!');
      // Reset form
      setFormData({
        jobType: '',
        companyName: '',
        positionName: '',
        jobDescription: '',
        stipend: '',
        location: '',
        workMode: '',
        duration: '',
        applyLastDate: '',
        skillsRequired: [],
        cgpaRequired: '',
        priorExperience: '',
        department: '',
        year: '',
        additionalRequirements: ''
      });
    } catch (err) {
      setError('Failed to post job. Please try again.');
    }
    
    setLoading(false);
  };

  return (
    <div>
      <div className="text-center mb-4">
        <h2 style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: 'var(--dark-gray)',
          marginBottom: '0.5rem'
        }}>
          Post Job/Internship
        </h2>
        <p style={{ color: 'var(--secondary-gray)' }}>
          Create a new job posting for students
        </p>
      </div>

      <div className="card">
        {error && (
          <div style={{
            backgroundColor: '#fef2f2',
            color: '#dc2626',
            padding: '0.75rem',
            borderRadius: '0.5rem',
            marginBottom: '1rem',
            border: '1px solid #fecaca'
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            backgroundColor: '#f0fdf4',
            color: '#166534',
            padding: '0.75rem',
            borderRadius: '0.5rem',
            marginBottom: '1rem',
            border: '1px solid #bbf7d0'
          }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Basic Information */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--dark-gray)', marginBottom: '1rem' }}>
              Basic Information
            </h3>
            
            <div className="grid grid-2" style={{ marginBottom: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Job Type *</label>
                <select
                  name="jobType"
                  className="form-select"
                  value={formData.jobType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Job Type</option>
                  <option value="internship">Internship</option>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="contract">Contract</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  className="form-input"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="grid grid-2" style={{ marginBottom: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Position Name *</label>
                <input
                  type="text"
                  name="positionName"
                  className="form-input"
                  value={formData.positionName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Stipend/Salary *</label>
                <input
                  type="text"
                  name="stipend"
                  className="form-input"
                  value={formData.stipend}
                  onChange={handleChange}
                  placeholder="e.g., ₹25,000/month or ₹6 LPA"
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Job Description *</label>
              <textarea
                name="jobDescription"
                className="form-input"
                value={formData.jobDescription}
                onChange={handleChange}
                rows="4"
                placeholder="Describe the role, responsibilities, and what the student will learn..."
                required
              />
            </div>
          </div>

          {/* Job Details */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--dark-gray)', marginBottom: '1rem' }}>
              Job Details
            </h3>
            
            <div className="grid grid-3" style={{ marginBottom: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Location *</label>
                <select
                  name="location"
                  className="form-select"
                  value={formData.location}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Location</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="mumbai">Mumbai</option>
                  <option value="delhi">Delhi</option>
                  <option value="pune">Pune</option>
                  <option value="chennai">Chennai</option>
                  <option value="hyderabad">Hyderabad</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Work Mode *</label>
                <select
                  name="workMode"
                  className="form-select"
                  value={formData.workMode}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Work Mode</option>
                  <option value="remote">Remote</option>
                  <option value="onsite">On-site</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Duration *</label>
                <select
                  name="duration"
                  className="form-select"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Duration</option>
                  <option value="1-month">1 Month</option>
                  <option value="2-months">2 Months</option>
                  <option value="3-months">3 Months</option>
                  <option value="6-months">6 Months</option>
                  <option value="1-year">1 Year</option>
                  <option value="permanent">Permanent</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Application Last Date *</label>
              <input
                type="date"
                name="applyLastDate"
                className="form-input"
                value={formData.applyLastDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Requirements */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--dark-gray)', marginBottom: '1rem' }}>
              Requirements
            </h3>
            
            <div className="grid grid-3" style={{ marginBottom: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Minimum CGPA *</label>
                <select
                  name="cgpaRequired"
                  className="form-select"
                  value={formData.cgpaRequired}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select CGPA</option>
                  <option value="6.0">6.0</option>
                  <option value="6.5">6.5</option>
                  <option value="7.0">7.0</option>
                  <option value="7.5">7.5</option>
                  <option value="8.0">8.0</option>
                  <option value="8.5">8.5</option>
                  <option value="9.0">9.0</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Prior Experience *</label>
                <select
                  name="priorExperience"
                  className="form-select"
                  value={formData.priorExperience}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Experience</option>
                  <option value="no-experience">No Experience Required</option>
                  <option value="1-internship">1 Internship</option>
                  <option value="2-internships">2+ Internships</option>
                  <option value="1-year">1 Year Experience</option>
                  <option value="2-years">2+ Years Experience</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Department *</label>
                <select
                  name="department"
                  className="form-select"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="all">All Departments</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="CSE">Computer Science Engineering</option>
                  <option value="ECE">Electronics & Communication Engineering</option>
                  <option value="BioTech">BioTechnology</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Academic Year *</label>
              <select
                name="year"
                className="form-select"
                value={formData.year}
                onChange={handleChange}
                required
              >
                <option value="">Select Year</option>
                <option value="all">All Years</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="5th Year">5th Year</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Skills Required *</label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '0.5rem',
                marginTop: '0.5rem'
              }}>
                {skillOptions.map(skill => (
                  <label key={skill} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem',
                    border: '1px solid var(--border-gray)',
                    borderRadius: '0.25rem',
                    cursor: 'pointer',
                    backgroundColor: formData.skillsRequired.includes(skill) ? 'var(--caramel-yellow)' : 'white',
                    color: formData.skillsRequired.includes(skill) ? 'white' : 'var(--dark-gray)'
                  }}>
                    <input
                      type="checkbox"
                      checked={formData.skillsRequired.includes(skill)}
                      onChange={() => handleSkillToggle(skill)}
                      style={{ margin: 0 }}
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Additional Requirements</label>
              <textarea
                name="additionalRequirements"
                className="form-input"
                value={formData.additionalRequirements}
                onChange={handleChange}
                rows="3"
                placeholder="Any additional requirements, benefits, or information..."
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setFormData({
                jobType: '',
                companyName: '',
                positionName: '',
                jobDescription: '',
                stipend: '',
                location: '',
                workMode: '',
                duration: '',
                applyLastDate: '',
                skillsRequired: [],
                cgpaRequired: '',
                priorExperience: '',
                department: '',
                year: '',
                additionalRequirements: ''
              })}
            >
              Reset Form
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Posting Job...' : 'Post Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostJob;
