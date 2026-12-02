import { Main } from '@/components/main';
import { type Entry, NameList } from '@/components/name-list';
import { PageHeader } from '@/components/page-header';
import { Section, Sections } from '@/components/section-label';
import { SiteLayout } from '@/layouts/site-layout';

const sections: { title: string; entries: Entry[] }[] = [
    {
        title: 'Stack',
        entries: [
            { name: 'Laravel', note: 'As the good Lord intended' },
            { name: 'React + TypeScript', note: "At some point it's easier to follow the zeitgeist" },
            { name: 'Tailwind', note: 'Self-explanatory' },
            { name: 'SQLite / MySQL', note: "I'll get around to Postgres eventually" },
            { name: 'AWS', note: "There's no other options" },
            { name: 'Cloudflare', note: "Can't trust anyone these days" },
        ],
    },
    {
        title: 'Software',
        entries: [
            { name: 'Comet', note: 'FOTM browser of choice (until I go back to Firefox)' },
            { name: 'Linear', note: "I'm not middle management enough to respect a Jira dashboard" },
            { name: 'Notion', note: 'Miss me with those Atlassian products' },
            { name: 'Claude', note: 'Truly innovative, I know' },
            { name: 'Monologue', note: 'I work remote, gotta talk to someone (read: Claude)' },
            { name: 'Slack', note: 'Teams users are hostages of Microslop' },
        ],
    },
    {
        title: 'Hardware',
        entries: [
            { name: 'MacBook Pro M4', note: "Because I'm not smart enough for Linux" },
            { name: 'Fifine Condenser Mic', note: "I've been told I have a face for radio" },
            { name: 'AirPods Max 2', note: 'Sticking to the uninformed consumerist theme' },
            { name: 'ZSA Moonlander', note: "I still hit 'x' instead of 'c' 200 times a day" },
        ],
    },
    {
        title: 'Tools',
        entries: [
            { name: 'Ghostty', note: "Because I don't want AI in my terminal (looking at you, Warp...)" },
            { name: 'Neovim', note: 'btw' },
            { name: 'Nix', note: "I'm a creature of habit, I can't function if it's not a flake" },
            { name: 'Claude Code', note: 'Like the rest of the world' },
            { name: 'Herdr', note: 'Most of my success is due to tmux' },
        ],
    },
];

const Uses = () => (
    <SiteLayout>
        <Main>
            <PageHeader heading="Uses" intro="The tools, software, and hardware I use on a daily basis." />
            <Sections>
                {sections.map((section) => (
                    <Section key={section.title} title={section.title}>
                        <NameList entries={section.entries} />
                    </Section>
                ))}
            </Sections>
        </Main>
    </SiteLayout>
);

export default Uses;
