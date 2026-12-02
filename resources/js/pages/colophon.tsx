import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

import { NameList } from '@/components/name-list';
import { PageHeader, PageSection } from '@/components/page-header';
import { SiteLayout } from '@/layouts/site-layout';

const stack = [
    { name: 'Laravel for Rust', note: 'One binary serves every page, migrations included' },
    { name: 'Inertia + React', note: 'Server-side routing, React for the views' },
    { name: 'Astryx + StyleX', note: 'Components and compiled atomic CSS, no runtime' },
    { name: 'Markdown + Shiki', note: 'Plain markdown, highlighted at build in Tokyo Night' },
    { name: 'Postgres', note: 'Where posts land on every deploy' },
    { name: 'Laravel Cloud', note: 'Hosting, with post images in R2' },
];

const Colophon = () => (
    <SiteLayout>
        <PageHeader heading="Colophon" intro="What this site is built out of, and why each piece is here." />
        <PageSection title="Stack">
            <NameList entries={stack} />
        </PageSection>
        <PageSection title="Highlighted at build">
            <Text as="p">
                Posts are markdown in a git repo. The build renders each one to HTML and highlights its code with Shiki,
                and every deploy loads the result into Postgres. Pages serve that stored HTML, so your browser never
                downloads a syntax highlighter.
            </Text>
        </PageSection>
        <PageSection title="Lineage">
            <VStack gap={3}>
                <Text as="p">
                    The writing here goes back to October 2019 and has outlived a few versions of the site around it,
                    including an Astro one I <Link href="/blog/migrating-to-astro">wrote about in 2023</Link> and a
                    statically exported Next.js one after that.
                </Text>
                <Text as="p">
                    The posts are markdown in a git repo so that the next rewrite is a rendering problem instead of a
                    migration.
                </Text>
            </VStack>
        </PageSection>
    </SiteLayout>
);

export default Colophon;
