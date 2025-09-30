    { jobTitle: 'Frontend Developer', company: 'TechCorp', status: 'scheduled', salary: '₹25,000/month', interviewDate: '2024-03-20' },
    { jobTitle: 'Full Stack Developer', company: 'StartupXYZ', status: 'accepted', salary: '₹8-12 LPA', interviewDate: '2024-03-18' },
    { jobTitle: 'React Developer', company: 'WebTech', status: 'pending', salary: '₹6-10 LPA', interviewDate: null },
    { jobTitle: 'JavaScript Developer', company: 'CodeCorp', status: 'rejected', salary: '₹5-8 LPA', interviewDate: null },
    { jobTitle: 'UI Developer', company: 'DesignStudio', status: 'accepted', salary: '₹7-9 LPA', interviewDate: '2024-03-22' }
  ];

  const allMockJobs = [
    { title: 'Frontend Developer Intern', company: 'TechCorp', salary: '₹25,000/month', location: 'Bangalore', skills: ['React', 'JavaScript', 'HTML', 'CSS'], deadline: '2024-03-15', type: 'Internship', match: 80 },
    { title: 'Full Stack Developer', company: 'StartupXYZ', salary: '₹8-12 LPA', location: 'Mumbai', skills: ['Node.js', 'React', 'MongoDB', 'Express'], deadline: '2024-03-20', type: 'Full Time', match: 85 },
    { title: 'Data Science Intern', company: 'DataTech', salary: '₹30,000/month', location: 'Remote', skills: ['Python', 'SQL', 'Machine Learning', 'Pandas'], deadline: '2024-03-25', type: 'Internship', match: 60 },
    { title: 'React Developer', company: 'WebTech', salary: '₹6-10 LPA', location: 'Chennai', skills: ['React', 'Redux', 'TypeScript', 'Jest'], deadline: '2024-03-18', type: 'Full Time', match: 75 },
    { title: 'Mobile Developer', company: 'AppCorp', salary: '₹7-11 LPA', location: 'Delhi', skills: ['React Native', 'JavaScript', 'MongoDB', 'Express'], deadline: '2024-03-22', type: 'Full Time', match: 70 }
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      position: 'relative'
    }}>
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.5)',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--primary-gradient)',
                borderRadius: 'var(--radius-xl)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: 'var(--shadow-lg)'
              }}>
                👨‍🎓
              </div>
              <h1 style={{
                margin: 0,
                fontSize: '1.75rem',
                fontWeight: '800',
                color: 'var(--gray-900)',
                fontFamily: 'var(--font-heading)'
              }}>
                Student Portal
              </h1>
            </div>
            
            <div style={{
              display: 'flex',
              gap: '1rem',
              padding: '0.5rem 1rem',
              background: 'rgba(255, 255, 255, 0.8)',
              borderRadius: 'var(--radius-full)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(226, 232, 240, 0.5)'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-600)' }}>5</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>Applied</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--success-600)' }}>2</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>Accepted</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2rem',
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          padding: '0.5rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid rgba(226, 232, 240, 0.3)',
          boxShadow: 'var(--shadow-lg)'
        }}>
          {[
            { id: 'overview', label: 'Overview', icon: '📊', gradient: 'var(--primary-gradient)', color: '#3b82f6' },
            { id: 'jobs', label: 'Jobs', icon: '💼', gradient: 'var(--accent-gradient)', color: '#8b5cf6' },
            { id: 'applications', label: 'Applications', icon: '📝', gradient: 'var(--warning-gradient)', color: '#f59e0b' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                background: activeTab === tab.id ? tab.gradient : 'transparent',
                color: activeTab === tab.id ? 'white' : 'var(--gray-600)',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                fontSize: '0.875rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                position: 'relative'
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Content */}
        {activeTab === 'overview' ? (
          <OverviewSection setActiveTab={setActiveTab} userApplications={userApplications} allJobs={allMockJobs} />
        ) : (
          <div className="card animate-fade-in" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section</h3>
            <p>Coming soon...</p>
          </div>
        )}
      </main>
    </div>
  );
}
