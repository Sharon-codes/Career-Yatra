import React from 'react';

function DepartmentSpecific({ formData, updateFormData, nextStep, prevStep }) {
  const handleChange = (e) => {
    updateFormData({ [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    nextStep();
  };

  const isTechDepartment = ['AI/ML', 'CSE', 'ECE'].includes(formData.department);
  const isBioTech = formData.department === 'BioTech';

  if (!formData.department) {
    return (
      <div className="text-center">
        <p style={{ color: 'var(--secondary-gray)' }}>
          Please complete the basic information first to see department-specific fields.
        </p>
        <button onClick={prevStep} className="btn btn-secondary">
          ← Go Back
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="text-center mb-3">
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'var(--dark-gray)',
          marginBottom: '0.5rem'
        }}>
          Professional Details for {formData.department}
        </h3>
        <p style={{ color: 'var(--secondary-gray)' }}>
          Add your professional links and achievements
        </p>
      </div>

      {isTechDepartment && (
        <>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">LinkedIn Profile Link *</label>
              <input
                type="url"
                name="linkedinLink"
                className="form-input"
                value={formData.linkedinLink}
                onChange={handleChange}
                required
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>

            <div className="form-group">
              <label className="form-label">GitHub Profile Link *</label>
              <input
                type="url"
                name="githubLink"
                className="form-input"
                value={formData.githubLink}
                onChange={handleChange}
                required
                placeholder="https://github.com/yourusername"
              />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">HackerRank Profile Link *</label>
              <input
                type="url"
                name="hackerrankLink"
                className="form-input"
                value={formData.hackerrankLink}
                onChange={handleChange}
                required
                placeholder="https://hackerrank.com/yourprofile"
              />
            </div>

            <div className="form-group">
              <label className="form-label">LeetCode Profile Link *</label>
              <input
                type="url"
                name="leetcodeLink"
                className="form-input"
                value={formData.leetcodeLink}
                onChange={handleChange}
                required
                placeholder="https://leetcode.com/yourprofile"
              />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">HackerRank Achievements *</label>
              <textarea
                name="hackerrankAchievements"
                className="form-textarea"
                value={formData.hackerrankAchievements}
                onChange={handleChange}
                required
                placeholder="e.g., 5-star rating in Python, Gold badge in Problem Solving"
                style={{ minHeight: '100px' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">LeetCode Achievements *</label>
              <textarea
                name="leetcodeAchievements"
                className="form-textarea"
                value={formData.leetcodeAchievements}
                onChange={handleChange}
                required
                placeholder="e.g., Solved 200+ problems, Contest rating 1500+"
                style={{ minHeight: '100px' }}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Projects Done *</label>
            <textarea
              name="projects"
              className="form-textarea"
              value={formData.projects}
              onChange={handleChange}
              required
              placeholder="Describe your major projects with technologies used and outcomes"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Internships Completed</label>
            <textarea
              name="internships"
              className="form-textarea"
              value={formData.internships}
              onChange={handleChange}
              placeholder="Describe your internship experiences, companies, and key learnings"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Open Source Contributions</label>
            <textarea
              name="openSourceContributions"
              className="form-textarea"
              value={formData.openSourceContributions}
              onChange={handleChange}
              placeholder="List your open source contributions, repositories, and impact"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Certifications</label>
            <textarea
              name="certifications"
              className="form-textarea"
              value={formData.certifications}
              onChange={handleChange}
              placeholder="List relevant certifications with issuing organizations"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Research Work</label>
            <textarea
              name="research"
              className="form-textarea"
              value={formData.research}
              onChange={handleChange}
              placeholder="Describe your research work, papers, or ongoing projects"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Publications</label>
            <textarea
              name="publications"
              className="form-textarea"
              value={formData.publications}
              onChange={handleChange}
              placeholder="List your published papers, journals, or conference proceedings"
            />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Hackathon Wins</label>
              <textarea
                name="hackathonWins"
                className="form-textarea"
                value={formData.hackathonWins}
                onChange={handleChange}
                placeholder="List hackathons participated and prizes won"
                style={{ minHeight: '100px' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Capstone Project</label>
              <textarea
                name="capstoneProject"
                className="form-textarea"
                value={formData.capstoneProject}
                onChange={handleChange}
                placeholder="Describe your capstone/final year project"
                style={{ minHeight: '100px' }}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Key Achievements</label>
            <textarea
              name="keyAchievements"
              className="form-textarea"
              value={formData.keyAchievements}
              onChange={handleChange}
              placeholder="Any other notable achievements, awards, or recognitions"
            />
          </div>
        </>
      )}

      {isBioTech && (
        <>
          <div className="form-group">
            <label className="form-label">LinkedIn Profile Link *</label>
            <input
              type="url"
              name="linkedinLink"
              className="form-input"
              value={formData.linkedinLink}
              onChange={handleChange}
              required
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Research Work *</label>
            <textarea
              name="researchBioTech"
              className="form-textarea"
              value={formData.researchBioTech}
              onChange={handleChange}
              required
              placeholder="Describe your research work, methodologies, and findings"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Projects Done *</label>
            <textarea
              name="projects"
              className="form-textarea"
              value={formData.projects}
              onChange={handleChange}
              required
              placeholder="Describe your biotechnology projects, lab work, and outcomes"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Conference Presentations</label>
            <textarea
              name="conferences"
              className="form-textarea"
              value={formData.conferences}
              onChange={handleChange}
              placeholder="List conferences where you presented your work"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Certifications</label>
            <textarea
              name="certifications"
              className="form-textarea"
              value={formData.certifications}
              onChange={handleChange}
              placeholder="List relevant biotechnology certifications and courses"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Competitions Won</label>
            <textarea
              name="competitionsWon"
              className="form-textarea"
              value={formData.competitionsWon}
              onChange={handleChange}
              placeholder="List competitions, challenges, or contests you've won"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Published Research</label>
            <textarea
              name="publishedResearch"
              className="form-textarea"
              value={formData.publishedResearch}
              onChange={handleChange}
              placeholder="List your published research papers and articles"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Internships</label>
            <textarea
              name="internshipBioTech"
              className="form-textarea"
              value={formData.internshipBioTech}
              onChange={handleChange}
              placeholder="Describe your biotechnology internships and industry experience"
            />
          </div>
        </>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        <button type="button" onClick={prevStep} className="btn btn-secondary">
          ← Back: Basic Info
        </button>
        <button type="submit" className="btn btn-primary">
          Next: Skills & Expertise →
        </button>
      </div>
    </form>
  );
}

export default DepartmentSpecific;
