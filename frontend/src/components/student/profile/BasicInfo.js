import React from 'react';

function BasicInfo({ formData, updateFormData, nextStep }) {
  const handleChange = (e) => {
    updateFormData({ [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate required fields
    if (formData.name && formData.email && formData.mentorName && formData.collegeId && formData.year && formData.department) {
      nextStep();
    }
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
          Let's Start with the Basics
        </h3>
        <p style={{ color: 'var(--secondary-gray)' }}>
          Please provide your basic academic information
        </p>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input
            type="text"
            name="name"
            className="form-input"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input
            type="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="your.email@college.edu"
          />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label className="form-label">Mentor Name *</label>
          <input
            type="text"
            name="mentorName"
            className="form-input"
            value={formData.mentorName}
            onChange={handleChange}
            required
            placeholder="Your faculty mentor's name"
          />
        </div>

        <div className="form-group">
          <label className="form-label">College ID Number *</label>
          <input
            type="text"
            name="collegeId"
            className="form-input"
            value={formData.collegeId}
            onChange={handleChange}
            required
            placeholder="e.g., 2023CS001"
          />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label className="form-label">Academic Year *</label>
          <select
            name="year"
            className="form-select"
            value={formData.year}
            onChange={handleChange}
            required
          >
            <option value="">Select your current year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
            <option value="5th Year">5th Year</option>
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
            <option value="">Select your department</option>
            <option value="AI/ML">Artificial Intelligence & Machine Learning</option>
            <option value="CSE">Computer Science Engineering</option>
            <option value="ECE">Electronics & Communication Engineering</option>
            <option value="BioTech">BioTechnology</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
        <button type="submit" className="btn btn-primary">
          Next: Professional Details →
        </button>
      </div>
    </form>
  );
}

export default BasicInfo;
