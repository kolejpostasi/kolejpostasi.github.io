import type { Post, PublicTag } from '../types/index.js';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api').replace(/\/+$/, '');
const SERVER_ORIGIN = API_BASE_URL.replace(/\/api$/, '');

export function resolveImageUrl(relativeOrAbsoluteUrl: string): string {
  if (!relativeOrAbsoluteUrl) return '';
  if (relativeOrAbsoluteUrl.startsWith('http://') || relativeOrAbsoluteUrl.startsWith('https://')) {
    return relativeOrAbsoluteUrl;
  }
  const cleanPath = relativeOrAbsoluteUrl.startsWith('/') ? relativeOrAbsoluteUrl : `/${relativeOrAbsoluteUrl}`;
  return `${SERVER_ORIGIN}${cleanPath}`;
}

export const publicApi = {
  async getPosts(params?: { search?: string; tag?: string }): Promise<Post[]> {
    const url = new URL(`${API_BASE_URL}/posts`);
    if (params?.search && params.search.trim()) {
      url.searchParams.set('search', params.search.trim());
    }
    if (params?.tag && params.tag.trim()) {
      url.searchParams.set('tag', params.tag.trim());
    }

    const response = await fetch(url.toString(), {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Haberler yüklenirken bir sorun oluştu.');
    }

    const data = await response.json();
    const rawPosts: Post[] = data.posts || [];

    // Ensure image URLs are fully qualified for the public frontend
    return rawPosts.map((post) => ({
      ...post,
      images: (post.images || []).map((img) => ({
        ...img,
        url: resolveImageUrl(img.url),
      })),
    }));
  },

  async getTags(): Promise<PublicTag[]> {
    const response = await fetch(`${API_BASE_URL}/tags`, {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.tags || [];
  },
};
