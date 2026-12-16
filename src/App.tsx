import React, { useState, useEffect, useCallback } from 'react';
import { publicApi } from './services/api.js';
import type { Post, PublicTag } from './types/index.js';
import { Header } from './components/Header.js';
import { SearchAndFilter } from './components/SearchAndFilter.js';
import { PostCard } from './components/PostCard.js';
import { Footer } from './components/Footer.js';
import { RefreshCw, BookOpen } from './components/Icons.js';
import schoolBannerUrl from './assets/school-banner.webp';

export const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [tags, setTags] = useState<PublicTag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [fetchedPosts, fetchedTags] = await Promise.all([
        publicApi.getPosts({
          search: searchTerm || undefined,
          tag: selectedTag || undefined,
        }),
        publicApi.getTags(),
      ]);

      setPosts(fetchedPosts);
      setTags(fetchedTags);
    } catch (err) {
      console.error('Failed to load posts:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedTag]);

  useEffect(() => {
    // debounce search to limit requests
    const timer = setTimeout(() => {
      loadData();
    }, 250);

    return () => clearTimeout(timer);
  }, [loadData]);

  const handleSelectTag = (tagName: string | null) => {
    setSelectedTag(tagName);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <img
        className="school-banner"
        src={schoolBannerUrl}
        alt="Okul binası ve bahçesi"
        width={1110}
        height={833}
        fetchPriority="high"
        decoding="async"
      />

      <main className="site-container site-main" style={{ flex: 1 }}>
        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedTag={selectedTag}
          onSelectTag={handleSelectTag}
          tags={tags}
        />

        {loading && (
          <div className="state-box">
            <RefreshCw size={36} className="spin" style={{ color: 'var(--color-school-blue)', margin: '0 auto 1rem' }} />
            <p style={{ fontWeight: 600, color: 'var(--color-school-blue)' }}>Haberler yükleniyor...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-box state-error" role="alert">
            <h2 className="state-error-title">
              Yazılara şu anda ulaşılamıyor.
            </h2>
            <p className="state-error-description">
              Sunucuyla bağlantı kurulamadı. Lütfen biraz sonra tekrar deneyin.
            </p>
            <button
              type="button"
              className="tag-chip active"
              onClick={loadData}
              style={{ display: 'inline-flex', padding: '0.6rem 1.25rem' }}
            >
              <RefreshCw size={16} />
              <span>Tekrar Dene</span>
            </button>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="state-box">
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-school-blue-soft)',
              color: 'var(--color-school-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem',
            }}>
              <BookOpen size={32} />
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--color-school-blue)', marginBottom: '0.5rem' }}>
              {searchTerm || selectedTag ? 'Aramanıza uygun yazı bulunamadı' : 'Henüz yayınlanmış yazı bulunmuyor'}
            </h3>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '450px', margin: '0 auto 1.5rem' }}>
              {searchTerm || selectedTag
                ? 'Farklı bir arama terimi deneyebilir ya da seçili filtreleri kaldırabilirsiniz.'
                : 'Öğrencilerimizin hazırladığı yeni sayfa ve haberler çok yakında burada paylaşılacaktır.'}
            </p>
            {(searchTerm || selectedTag) && (
              <button
                type="button"
                className="tag-chip active"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTag(null);
                }}
                style={{ padding: '0.6rem 1.25rem' }}
              >
                Filtreleri Temizle
              </button>
            )}
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="posts-feed">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onSelectTag={handleSelectTag}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
