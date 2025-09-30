import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section style={{
      padding: '5rem 0',
      background: 'linear-gradient(135deg, #fff5f0 0%, #ffe8dc 50%, #ffd4c4 100%)',
      minHeight: '90vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '120px',
        height: '120px',
        background: 'radial-gradient(circle, rgba(255, 107, 53, 0.2), transparent)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '15%',
        width: '80px',
        height: '80px',
        background: 'radial-gradient(circle, rgba(247, 147, 30, 0.2), transparent)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '20%',
        width: '100px',
        height: '100px',
        background: 'radial-gradient(circle, rgba(255, 140, 66, 0.2), transparent)',
        borderRadius: '50%',
        animation: 'float 7s ease-in-out infinite'
      }} />

      <div className="container">
        <div style={{ 
          textAlign: 'center', 
          maxWidth: '1000px', 
          margin: '0 auto',
          transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 1s ease-out'
        }}>
          <div style={{
            marginBottom: '2rem',
            animation: 'bounce 2s ease-in-out infinite'
          }}>
            <img 
              src="/image.png" 
              alt="Career Yatra Logo" 
              style={{
                width: '180px',
                height: '180px',
                objectFit: 'contain',
                margin: '0 auto',
                borderRadius: 'var(--radius-2xl)',
                boxShadow: '0 20px 50px rgba(255, 107, 53, 0.3)'
              }}
            />
          </div>
          
          <h1 style={{
            fontSize: '4rem',
            fontWeight: '800',
            color: '#ff6b35',
            marginBottom: '1.5rem',
            lineHeight: '1.1',
            fontFamily: 'var(--font-heading)',
            textShadow: '0 4px 8px rgba(255, 107, 53, 0.2)'
          }}>
            Career Yatra
          </h1>
          
          <h2 style={{
            fontSize: '2.2rem',
            fontWeight: '700',
            color: '#1e293b',
            marginBottom: '1.5rem',
            lineHeight: '1.3',
            fontFamily: 'var(--font-heading)'
          }}>
            Your Journey to Success Starts Here
          </h2>
          
          <p style={{
            fontSize: '1.3rem',
            color: 'var(--gray-600)',
            marginBottom: '3rem',
            lineHeight: '1.8',
            maxWidth: '800px',
            margin: '0 auto 3rem',
            fontWeight: '500'
          }}>
            Connect students with mentors, streamline job applications, and track your placement journey with our intelligent platform designed for technical education institutions.
          </p>
          
          <div style={{ 
            display: 'flex', 
            gap: '1.5rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            marginBottom: '4rem'
          }}>
            <Link 
              to="/signup" 
              style={{ 
                fontSize: '1.2rem', 
                padding: '1.25rem 3rem',
                background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: 'var(--radius-xl)',
                fontWeight: '700',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 25px rgba(255, 107, 53, 0.4)',
                transform: 'translateY(0)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-4px) scale(1.05)';
                e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 53, 0.5)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.4)';
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>🚀</span> Get Started Free
            </Link>
            <Link 
              to="/login" 
              style={{ 
                fontSize: '1.2rem', 
                padding: '1.25rem 3rem',
                background: 'rgba(255, 255, 255, 0.9)',
                color: '#ff6b35',
                textDecoration: 'none',
                borderRadius: 'var(--radius-xl)',
                fontWeight: '700',
                border: '3px solid #ff6b35',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                backdropFilter: 'blur(10px)'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#ff6b35';
                e.target.style.color = 'white';
                e.target.style.transform = 'translateY(-4px) scale(1.05)';
                e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 53, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.9)';
                e.target.style.color = '#ff6b35';
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>🔑</span> Login
            </Link>
          </div>

          {/* Stats - 2x2 Grid with Orange Theme */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.5rem',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            {[
              { number: '500+', label: 'Students', icon: '👥', gradient: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' },
              { number: '50+', label: 'Mentors', icon: '👨‍🏫', gradient: 'linear-gradient(135deg, #f7931e 0%, #ff8c42 100%)' },
              { number: '100+', label: 'Jobs Posted', icon: '💼', gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
              { number: '95%', label: 'Success Rate', icon: '📈', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' }
            ].map((stat, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '2rem 1.5rem',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: 'var(--radius-2xl)',
                boxShadow: '0 8px 25px rgba(255, 107, 53, 0.15)',
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                opacity: isVisible ? 1 : 0,
                transition: `all 0.8s ease-out ${index * 0.1}s`,
                border: '2px solid rgba(255, 107, 53, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 107, 53, 0.25)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.15)';
              }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: stat.gradient
                }} />
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '0.75rem'
                }}>
                  {stat.icon}
                </div>
                <div style={{
                  fontSize: '3rem',
                  fontWeight: '800',
                  background: stat.gradient,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--font-heading)'
                }}>
                  {stat.number}
                </div>
                <div style={{
                  fontSize: '0.9rem',
                  color: 'var(--gray-600)',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        `
      }} />
    </section>
  );
}

export default Hero;