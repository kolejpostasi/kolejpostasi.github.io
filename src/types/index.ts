export interface PostImage {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  position: number;
}

export interface Tag {
  id: string;
  name: string;
}

export interface Post {
  id: string;
  title: string;
  preparedBy: string;
  publishedAt: string;
  createdAt: string;
  tags: Tag[];
  images: PostImage[];
}

export interface PublicTag {
  id: string;
  name: string;
  count: number;
}
