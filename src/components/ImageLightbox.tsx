import React, { useEffect, useState } from 'react';
import type { PostImage } from '../types/index.js';
import { X, ChevronLeft, ChevronRight } from './Icons.js';

interface ImageLightboxProps {
  images: PostImage[];
  initialIndex: number;
  postTitle: string;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  initialIndex,
  postTitle,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, images.length]);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const currentImage = images[currentIndex];
  if (!currentImage) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Görsel Büyütücü">
      <div className="lightbox-header" onClick={(e) => e.stopPropagation()}>
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#f8fafc' }}>{postTitle}</h3>
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            Sayfa {currentIndex + 1} / {images.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: '0.5rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
          }}
          aria-label="Kapat"
        >
          <X size={24} />
        </button>
      </div>

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        {images.length > 1 && (
          <button
            type="button"
            className="lightbox-nav-btn prev"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="Önceki Sayfa"
            title="Önceki Sayfa"
          >
            <ChevronLeft size={28} />
          </button>
        )}

        <img
          src={currentImage.url}
          alt={`${postTitle} - Sayfa ${currentIndex + 1}`}
          className="lightbox-image"
        />

        {images.length > 1 && (
          <button
            type="button"
            className="lightbox-nav-btn next"
            onClick={handleNext}
            disabled={currentIndex === images.length - 1}
            aria-label="Sonraki Sayfa"
            title="Sonraki Sayfa"
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>
    </div>
  );
};
