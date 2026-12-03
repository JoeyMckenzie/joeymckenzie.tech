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
    hero_width: number | null;
    hero_height: number | null;
    reading_minutes: number;
    published_at: string;
    tags: Tag[];
}
