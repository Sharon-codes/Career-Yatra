import React from 'react';
import { useTranslation } from 'react-i18next';

function LanguageSwitcher({ position = 'fixed' }) {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const currentLang = i18n.language;

  const buttonStyle = (isActive) => ({
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: 'var(--radius-lg)',
    background: isActive 
      ? 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' 
      : 'transparent',
    color: isActive ? 'white' : '#ff6b35',
    fontWeight: '600',
    fontSize: '0.875rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '0.35rem',
    whiteSpace: 'nowrap'
  });

  const handleMouseOver = (e, lang) => {
    if (currentLang !== lang) {
      e.target.style.background = 'rgba(255, 107, 53, 0.1)';
    }
  };

  const handleMouseOut = (e, lang) => {
    if (currentLang !== lang) {
      e.target.style.background = 'transparent';
    }
  };

  return (
    <div style={{
      position: position,
      bottom: '20px',
      right: '20px',
      zIndex: 1000,
      display: 'flex',
      gap: '0.5rem',
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      padding: '0.75rem',
      borderRadius: 'var(--radius-xl)',
      border: '2px solid rgba(255, 107, 53, 0.1)',
      boxShadow: '0 10px 30px rgba(255, 107, 53, 0.2)',
      flexWrap: 'wrap',
      maxWidth: '300px'
    }}>
      <button
        onClick={() => changeLanguage('en')}
        style={buttonStyle(currentLang === 'en')}
        onMouseOver={(e) => handleMouseOver(e, 'en')}
        onMouseOut={(e) => handleMouseOut(e, 'en')}
      >
        🇬🇧 English
      </button>
      <button
        onClick={() => changeLanguage('hi')}
        style={buttonStyle(currentLang === 'hi')}
        onMouseOver={(e) => handleMouseOver(e, 'hi')}
        onMouseOut={(e) => handleMouseOut(e, 'hi')}
      >
        🇮🇳 हिन्दी
      </button>
      <button
        onClick={() => changeLanguage('mwr')}
        style={buttonStyle(currentLang === 'mwr')}
        onMouseOver={(e) => handleMouseOver(e, 'mwr')}
        onMouseOut={(e) => handleMouseOut(e, 'mwr')}
      >
        🇮🇳 मारवाड़ी
      </button>
    </div>
  );
}

export default LanguageSwitcher;
