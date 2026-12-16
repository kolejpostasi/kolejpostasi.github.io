import React from 'react';

export const Header: React.FC = () => {
  const today = new Date().toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <header className="masthead-wrapper">
      <div className="site-container">
        {/* Top date bar */}
        <div className="masthead-top-bar">
          <span>{today}</span>
          <span>Öğrenci Yayın Kurulu</span>
        </div>

        {/* Central Masthead Logo Treatment */}
        <div className="masthead-center">
          <h1 className="masthead-logo">
            KOLEJ POSTASI
          </h1>
          <div className="masthead-tagline">
            Dijital Okul Gazetesi
          </div>
        </div>

        {/* Edition meta line */}
        <div className="masthead-edition-line">
          <span>Haftalık & Aylık Öğrenci Yazıları</span>
          <span>Serbest Sayı</span>
          <span>Dijital Edisyon</span>
        </div>
      </div>
    </header>
  );
};
