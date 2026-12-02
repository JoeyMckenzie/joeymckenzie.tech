import { Link } from '@inertiajs/react';

import { Main } from '@/components/main';
import { NameList } from '@/components/name-list';
import { PageHeader } from '@/components/page-header';
import { Prose } from '@/components/prose';
import { Section, Sections } from '@/components/section-label';
import { SiteLayout } from '@/layouts/site-layout';

const stack = [
    { name: 'Laravel for Rust', note: 'One binary serves every page, migrations included' },
    { name: 'Inertia + React', note: 'Server-side routing, React for the views' },
    { name: 'StyleX', note: 'Compiled atomic CSS, no runtime' },
    { name: 'Markdown + Shiki', note: 'Plain markdown, highlighted at build in Tokyo Night' },
    { name: 'Geist Sans / Mono', note: 'Display and instrumentation' },
    { name: 'Postgres', note: 'Where posts land on every deploy' },
    { name: 'Laravel Cloud', note: 'Hosting, with post images in R2' },
];

const Colophon = () => (
    <SiteLayout>
        <Main>
            <PageHeader heading="Colophon" intro="What this site is built out of, and why each piece is here." />
            <Sections>
                <Section title="Stack">
                    <NameList entries={stack} />
                </Section>
                <Section title="Highlighted at build">
                    <Prose>
                        <p>
                            Posts are markdown in a git repo. The build renders each one to HTML and highlights its code
                            with Shiki, and every deploy loads the result into Postgres. Pages serve that stored HTML,
                            so your browser never downloads a syntax highlighter.
                        </p>
                    </Prose>
                </Section>
                <Section title="Readable by machines">
                    <Prose>
                        <p>
                            Every post is also its own markdown source. Add <code>index.md</code> to any post URL, or
                            hit the button at the top of one. There's an <a href="/rss.xml">RSS feed</a> and an{' '}
                            <a href="/llms.txt">llms.txt</a> index of the whole site.
                        </p>
                    </Prose>
                </Section>
                <Section title="Lineage">
                    <Prose>
                        <p>
                            The writing here goes back to October 2019 and has outlived a few versions of the site
                            around it, including an Astro one I{' '}
                            <Link href="/blog/migrating-to-astro">wrote about in 2023</Link> and a statically exported
                            Next.js one after that.
                        </p>
                        <p>
                            The posts are markdown in a git repo so that the next rewrite is a rendering problem instead
                            of a migration.
                        </p>
                    </Prose>
                </Section>
            </Sections>
        </Main>
    </SiteLayout>
);

export default Colophon;
