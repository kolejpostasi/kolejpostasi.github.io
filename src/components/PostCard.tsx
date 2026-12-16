import React, { useState } from 'react';
import type { Post } from '../types/index.js';
import { User, Calendar, ZoomIn, ChevronLeft, ChevronRight } from './Icons.js';
import { ImageLightbox } from './ImageLightbox.js';

interface PostCardProps {
  post: Post;
  onSelectTag: (tagName: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onSelectTag }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const images = post.images || [];
  const currentImage = images[activeImageIndex] || images[0];

  const formattedDate = new Date(post.publishedAt || post.createdAt).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handlePrevPage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex > 0) {
      setActiveImageIndex(activeImageIndex - 1);
    }
  };

  const handleNextPage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex < images.length - 1) {
      setActiveImageIndex(activeImageIndex + 1);
    }
  };

  return (
    <article className="post-card" id={`haber-${post.id}`}>
      {/* Canva Article Image Presentation */}
      {images.length > 0 && currentImage && (
        <div className="post-images-container">
          <div
            className="post-image-wrapper"
            onClick={() => setIsLightboxOpen(true)}
            title="Okumak için görseli büyütün"
          >
            <img
              src={currentImage.url}
              alt={`${post.title} - Sayfa ${activeImageIndex + 1}`}
              className="post-article-image"
              loading="lazy"
            />

            <button
              type="button"
              className="zoom-hint-button"
              onClick={(e) => {
                e.stopPropagation();
                setIsLightboxOpen(true);
              }}
              aria-label="Yazıyı büyüt"
            >
              <ZoomIn size={14} />
              <span>Büyüt</span>
            </button>

            {images.length > 1 && (
              <div className="image-page-badge">
                Sayfa {activeImageIndex + 1} / {images.length}
              </div>
            )}
          </div>

          {/* Multiple Canva Pages Pagination Controls */}
          {images.length > 1 && (
            <div style={{
              width: '100%',
              backgroundColor: '#0f172a',
              padding: '0.6rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handlePrevPage}
                disabled={activeImageIndex === 0}
                style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', background: '#1e293b', color: '#fff', border: 'none' }}
              >
                <ChevronLeft size={14} />
                <span>Önceki Sayfa</span>
              </button>

              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '4px',
                      border: 'none',
                      backgroundColor: idx === activeImageIndex ? 'var(--color-school-blue)' : '#334155',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                    aria-label={`Sayfa ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleNextPage}
                disabled={activeImageIndex === images.length - 1}
                style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', background: '#1e293b', color: '#fff', border: 'none' }}
              >
                <span>Sonraki Sayfa</span>
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Metadata & Headline Area */}
      <div className="post-content">
        <div className="post-meta-line">
          <div className="post-preparer">
            <User size={16} />
            <span>Hazırlayan: {post.preparedBy}</span>
          </div>

          <div className="post-date">
            <Calendar size={16} />
            <time dateTime={post.publishedAt || post.createdAt}>{formattedDate}</time>
          </div>
        </div>

        <h2 className="post-title">
          {post.title}
        </h2>

        {post.tags && post.tags.length > 0 && (
          <div className="post-tags-list">
            {post.tags.map((tag) => (
              <button
                key={tag.id}
                type="button"
                className="post-tag-item"
                onClick={() => onSelectTag(tag.name)}
                style={{ border: 'none' }}
              >
                #{tag.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Reading Lightbox */}
      {isLightboxOpen && (
        <ImageLightbox
          images={images}
          initialIndex={activeImageIndex}
          postTitle={post.title}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}
    </article>
  );
};
