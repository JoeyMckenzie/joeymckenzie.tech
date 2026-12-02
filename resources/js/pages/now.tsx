import { Main } from '@/components/main';
import { PageHeader } from '@/components/page-header';
import { Prose } from '@/components/prose';
import { Section, Sections } from '@/components/section-label';
import { SiteLayout } from '@/layouts/site-layout';

const Now = () => (
    <SiteLayout>
        <Main>
            <PageHeader
                heading="Now"
                intro="A living changelog of what I'm learning, tinkering with, and thinking about outside of client work."
                updated="2026-07"
                updatedLabel="updated jul 2026"
            />
            <Sections>
                <Section gap={16} title="Work">
                    <Prose>
                        <p>
                            I'm currently a Senior Developer at{' '}
                            <a href="https://www.givebutter.com/" target="_blank" rel="noreferrer">
                                Givebutter
                            </a>{' '}
                            building things with PHP, Laravel, TypeScript, and React. Our goal is to make the world a
                            better place and empower the changemaker in all of us.
                        </p>
                        <p>
                            I work on a lot of things, mainly Laravel and React. I love my job and the people I get to
                            work with. I love working with PHP and TypeScript, and do a lot to build our community and
                            empower our developers to be the best they can be.
                        </p>
                    </Prose>
                </Section>
                <Section gap={16} title="Online">
                    <Prose>
                        <p>
                            In my spare time, I write a lot of PHP and enjoy tinkering on ideas with Laravel. I've got
                            quite a few fun projects I've worked on that usually make their way over to the blog. Find
                            me on{' '}
                            <a href="https://github.com/joeymckenzie" target="_blank" rel="noreferrer">
                                GitHub
                            </a>
                            .
                        </p>
                    </Prose>
                </Section>
                <Section gap={16} title="Offline">
                    <Prose>
                        <p>
                            If I'm not sitting in front of a terminal, I'm chasing around my kid and spending time with
                            my family. I enjoy fishing, grabbing a drink at my local watering hole with friends, and
                            posting mid takes about software on{' '}
                            <a href="https://x.com/_joeyMcKenzie" target="_blank" rel="noreferrer">
                                X
                            </a>
                            .
                        </p>
                    </Prose>
                </Section>
            </Sections>
        </Main>
    </SiteLayout>
);

export default Now;
