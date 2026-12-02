export const site = {
    title: 'joeymckenzie.tech',
    author: 'Joey McKenzie',
    // Where each post's "view source" link points.
    repo: 'https://github.com/JoeyMckenzie/laravel-rust-blog',
    branch: 'main',
} as const;

export const nav = [
    { href: '/', label: 'home' },
    { href: '/blog', label: 'blog' },
    { href: '/now', label: 'now' },
    { href: '/uses', label: 'uses' },
    { href: '/cv', label: 'cv' },
] as const;
