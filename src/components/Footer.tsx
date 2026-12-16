import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-brand">KOLEJ POSTASI</div>
        <p className="footer-text">
          Öğrenciler tarafından hazırlanan bağımsız dijital okul gazetesi.
        </p>
        <p className="footer-text" style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.8 }}>
          &copy; {currentYear} KOLEJ POSTASI. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
};
