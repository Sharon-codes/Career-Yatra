import React, { useState, useEffect } from 'react';

function Features() {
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

    const element = document.getElementById('features-section');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const features = [
    {
      icon: '👤',
      title: 'Student Dashboard',
      description: 'Complete profile management with academic details, skills, and achievements. Track applications and get personalized job recommendations.',
      gradient: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)'
    },
    {
      icon: '👨‍🏫',
      title: 'Mentor Portal',
      description: 'Post jobs and internships, manage student approvals, track applications, and monitor your students\' progress all in one place.',
      gradient: 'linear-gradient(135deg, #f7931e 0%, #ff8c42 100%)'
    },
    {
      icon: '🎯',
      title: 'Smart Job Matching',
      description: 'Intelligent matching system that connects students with relevant opportunities based on skills, department, and preferences.',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    },
    {
      icon: '📋',
      title: 'Application Tracking',
      description: 'Real-time tracking of job applications with status updates, interview schedules, and placement progress monitoring.',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
    },
    {
      icon: '🤖',
      title: 'AI Training Assistant',
      description: 'Practice with AI-powered mock interviews and skill assessments. Get personalized feedback and improve your interview skills.',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)'
    },
    {
      icon: '📊',
      title: 'Analytics & Reports',
      description: 'Comprehensive dashboards showing placement statistics, application trends, and success metrics for both students and mentors.',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
    }
  ];

  return (
    <section id="features-section" style={{ 
      padding: '6rem 0', 
      background: 'linear-gradient(135deg, #ffffff 0%, #fff5f0 100%)',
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
            Platform Features
          </h2>
          <p style={{
            fontSize: '1.3rem',
            color: 'var(--gray-600)',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.7',
            fontWeight: '500'
          }}>
            Comprehensive tools for students and mentors to streamline the entire placement process
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="card"
              style={{ 
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                padding: '2.5rem',
                borderRadius: 'var(--radius-2xl)',
                boxShadow: '0 10px 30px rgba(255, 107, 53, 0.15)',
                textAlign: 'center',
                transition: 'all 0.4s ease',
                transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
                opacity: isVisible ? 1 : 0,
                transitionDelay: `${index * 0.1}s`,
                border: '2px solid rgba(255, 107, 53, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px) scale(1.03)';
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(255, 107, 53, 0.25)';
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
                background: feature.gradient
              }} />
              
              <div style={{
                width: '80px',
                height: '80px',
                background: feature.gradient,
                borderRadius: 'var(--radius-2xl)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                margin: '0 auto 1.5rem',
                boxShadow: '0 10px 25px rgba(255, 107, 53, 0.25)',
                animation: 'pulse 2s ease-in-out infinite'
              }}>
                {feature.icon}
              </div>
              
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'var(--gray-900)',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                {feature.title}
              </h3>
              
              <p style={{
                color: 'var(--gray-600)',
                lineHeight: '1.7',
                fontSize: '1rem',
                fontWeight: '500'
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.08); }
          }
        `
      }} />
    </section>
  );
}

export default Features;