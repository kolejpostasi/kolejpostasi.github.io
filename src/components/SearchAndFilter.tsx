import React from 'react';
import type { PublicTag } from '../types/index.js';
import { Search, X, Tag as TagIcon } from './Icons.js';

interface SearchAndFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  tags: PublicTag[];
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchTerm,
  onSearchChange,
  selectedTag,
  onSelectTag,
  tags,
}) => {
  return (
    <section className="search-filter-section" aria-label="Arama ve Etiket Filtreleme">
      <div className="search-bar-wrapper">
        <label htmlFor="newspaper-search" className="visually-hidden">
          Yazı başlığı, hazırlayan öğrenci veya etiket ara
        </label>
        <Search size={20} className="search-icon" />
        <input
          id="newspaper-search"
          type="text"
          className="search-input"
          placeholder="Yazı başlığı, hazırlayan öğrenci veya etiket ara..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Aramayı temizle"
            title="Aramayı temizle"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {tags.length > 0 && (
        <div className="tags-scroll-container">
          <button
            type="button"
            className={`tag-chip ${selectedTag === null ? 'active' : ''}`}
            onClick={() => onSelectTag(null)}
          >
            Tüm Haberler
          </button>

          {tags.map((tag) => {
            const isSelected = selectedTag === tag.name;
            return (
              <button
                key={tag.id}
                type="button"
                className={`tag-chip ${isSelected ? 'active' : ''}`}
                onClick={() => onSelectTag(isSelected ? null : tag.name)}
              >
                <TagIcon size={14} />
                <span>#{tag.name}</span>
                {tag.count > 0 && <span className="tag-chip-count">{tag.count}</span>}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
