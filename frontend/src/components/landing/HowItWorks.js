import React, { useState, useEffect } from 'react';

function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('how-it-works-section');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const steps = [
    {
      step: '1',
      title: 'Sign Up & Create Profile',
      description: 'Register as a student or mentor and create your comprehensive profile with academic details, skills, and preferences.',
      icon: '📝',
      gradient: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)'
    },
    {
      step: '2',
      title: 'Post Jobs / Browse Opportunities',
      description: 'Mentors post internships and jobs with detailed requirements. Students browse and discover relevant opportunities.',
      icon: '🔍',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    },
    {
      step: '3',
      title: 'Apply & Get Approved',
      description: 'Students apply to jobs, mentors review applications, and NOC approvals are processed through the platform.',
      icon: '✅',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
    },
    {
      step: '4',
      title: 'Track & Succeed',
      description: 'Monitor application status, track placement progress, and manage the entire journey through our intelligent dashboards.',
      icon: '🎯',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
    }
  ];

  return (
    <section id="how-it-works-section" style={{ 
      padding: '6rem 0', 
      background: 'linear-gradient(135deg, #fff5f0 0%, #ffe8dc 100%)',
      position: 'relative'
    }}>
      <div className="container">
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem',
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease-out'
        }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '800',
            color: '#ff6b35',
            marginBottom: '1rem',
            fontFamily: 'var(--font-heading)',
            textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
          }}>
            How It Works
          </h2>
          <p style={{
            fontSize: '1.3rem',
            color: 'var(--gray-600)',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.7',
            fontWeight: '500'
          }}>
            Simple steps to streamline your campus placement journey
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2rem',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          {steps.map((step, index) => (
            <div 
              key={index} 
              style={{
                textAlign: 'center',
                position: 'relative',
                transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
                opacity: isVisible ? 1 : 0,
                transition: `all 0.8s ease-out ${index * 0.1}s`,
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                padding: '2.5rem',
                borderRadius: 'var(--radius-2xl)',
                boxShadow: '0 10px 30px rgba(255, 107, 53, 0.15)',
                border: '2px solid rgba(255, 107, 53, 0.1)',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.03)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 107, 53, 0.25)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 107, 53, 0.15)';
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: step.gradient
              }} />
              
              <div style={{
                width: '80px',
                height: '80px',
                background: step.gradient,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                fontWeight: '800',
                color: 'white',
                margin: '0 auto 1.5rem',
                boxShadow: '0 10px 25px rgba(255, 107, 53, 0.3)',
                fontFamily: 'var(--font-heading)',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'scale(1.15) rotate(5deg)';
                e.target.style.boxShadow = '0 15px 35px rgba(255, 107, 53, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'scale(1) rotate(0deg)';
                e.target.style.boxShadow = '0 10px 25px rgba(255, 107, 53, 0.3)';
              }}
              >
                {step.icon}
              </div>
              
              <div style={{
                fontSize: '0.875rem',
                fontWeight: '700',
                color: '#ff6b35',
                marginBottom: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                Step {step.step}
              </div>
              
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'var(--gray-900)',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                {step.title}
              </h3>
              
              <p style={{
                color: 'var(--gray-600)',
                lineHeight: '1.7',
                fontSize: '1rem',
                fontWeight: '500'
              }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;