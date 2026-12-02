import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

import { PageHeader, PageSection } from '@/components/page-header';
import { SiteLayout } from '@/layouts/site-layout';

const Now = () => (
    <SiteLayout>
        <PageHeader
            heading="Now"
            intro="A living changelog of what I'm learning, tinkering with, and thinking about outside of client work."
            meta={<Text type="supporting">Updated July 2026</Text>}
        />
        <PageSection title="Work">
            <VStack gap={3}>
                <Text as="p">
                    I'm currently a Senior Developer at{' '}
                    <Link href="https://www.givebutter.com/" isExternalLink>
                        Givebutter
                    </Link>{' '}
                    building things with PHP, Laravel, TypeScript, and React. Our goal is to make the world a better
                    place and empower the changemaker in all of us.
                </Text>
                <Text as="p">
                    I work on a lot of things, mainly Laravel and React. I love my job and the people I get to work
                    with. I love working with PHP and TypeScript, and do a lot to build our community and empower our
                    developers to be the best they can be.
                </Text>
            </VStack>
        </PageSection>
        <PageSection title="Online">
            <Text as="p">
                In my spare time, I write a lot of PHP and enjoy tinkering on ideas with Laravel. I've got quite a few
                fun projects I've worked on that usually make their way over to the blog. Find me on{' '}
                <Link href="https://github.com/joeymckenzie" isExternalLink>
                    GitHub
                </Link>
                .
            </Text>
        </PageSection>
        <PageSection title="Offline">
            <Text as="p">
                If I'm not sitting in front of a terminal, I'm chasing around my kid and spending time with my family. I
                enjoy fishing, grabbing a drink at my local watering hole with friends, and posting mid takes about
                software on{' '}
                <Link href="https://x.com/_joeyMcKenzie" isExternalLink>
                    X
                </Link>
                .
            </Text>
        </PageSection>
    </SiteLayout>
);

export default Now;
