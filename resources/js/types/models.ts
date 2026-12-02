export interface Tag {
    id: number;
    slug: string;
}

export interface Post {
    id: number;
    slug: string;
    title: string;
    description: string;
    hero_image: string | null;
    reading_minutes: number;
    published_at: string;
    tags: Tag[];
}
