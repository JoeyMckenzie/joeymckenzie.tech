import { HStack } from '@astryxdesign/core/HStack';
import { List, ListItem } from '@astryxdesign/core/List';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';

import { PageHeader, PageSection } from '@/components/page-header';
import { SiteLayout } from '@/layouts/site-layout';

const experience = [
    {
        company: 'Givebutter',
        role: 'Senior Software Engineer II',
        dates: 'Aug 2025 — Present',
        summary:
            'Building things with PHP, Laravel, TypeScript, and React at a nonprofit fundraising platform that genuinely cares about doing good in the world. I love my job and the people I work with, which I understand is a rare and slightly suspicious thing to say.',
    },
    {
        company: 'Dayforce',
        role: 'Senior Software Engineer',
        dates: 'Jun 2024 — Aug 2025',
        summary:
            'C# and .NET in the HR and workforce management space. Enterprise security at scale is a humbling domain, and I have the threat models to prove it.',
    },
    {
        company: 'National Funding',
        role: 'Senior Software Engineer',
        dates: 'Jan 2022 — Jun 2024',
        summary:
            'C#, .NET, and AWS in the small business lending space. Serverless, Terraform, and more financial acronyms than any one person should have to know. I now have opinions about loan origination software.',
    },
    {
        company: 'MediKeeper',
        role: 'Software Engineer',
        dates: 'Dec 2020 — Jan 2022',
        summary:
            'C#, .NET, and Vue in the health and wellness space. Corporate wellness turns out to be a real industry, which I did not fully appreciate until I was neck-deep in it.',
    },
    {
        company: 'Sierra Pacific Industries',
        role: 'Applications Developer',
        dates: 'Jan 2020 — Dec 2020',
        summary:
            '.NET and Angular in the lumber and manufacturing space. Also some IBM RPG, briefly and involuntarily. I have made my peace with it.',
    },
    {
        company: 'VSP Vision Care',
        role: 'Associate Software Engineer',
        dates: 'Jun 2018 — Jan 2020',
        summary:
            'Java, Spring Boot, and Angular in the optical insurance space. My first enterprise job, where I learned that healthcare billing is its own entire universe with its own rules, customs, and ancient dialects.',
    },
    {
        company: 'SAIC (formerly Engility)',
        role: 'Operations Research Analyst',
        dates: 'Sept 2016 — May 2018',
        summary:
            'R, Python, SQL, and .NET in the federal defense contracting space. I started my career building cost models for Navy shipbuilding programs, which is still the most interesting sentence I have ever had to explain at a party.',
    },
];

const education = [
    { school: 'San Diego State University', degree: 'B.S. Astronomy, Minor in Mathematics', dates: '2011 — 2016' },
];

const skills = [
    {
        category: 'Will yap about (and pays my bills)',
        items: ['PHP', 'Laravel', 'TypeScript', 'React', 'Rust', 'Inertia.js'],
    },
    {
        category: 'What previously paid my bills',
        items: ['C#', '.NET', 'Azure', 'Angular', 'Vue', 'Next.js', 'Java', 'Spring Boot'],
    },
    {
        category: 'The glue nobody thanks (that also pays my bills)',
        items: ['AWS', 'Docker', 'Terraform', 'GitHub', 'Kubernetes'],
    },
];

const Dates = ({ children }: { children: string }) => (
    <Text type="supporting" color="secondary" textWrap="nowrap">
        {children}
    </Text>
);

const Cv = () => (
    <SiteLayout>
        <PageHeader
            heading="Joey McKenzie"
            intro="Product engineer with a passion for tinkering, building web applications, distributed systems, and the occasional thing I probably should not have over-engineered. I started my career analyzing Navy shipbuilding costs, which is a sentence that still surprises me. I've worked in a lot of language ecosystems. These days I mostly write PHP and TypeScript and try to leave codebases better than I found them."
        />
        <PageSection title="Experience">
            <List edge="flush" hasDividers>
                {experience.map((job) => (
                    <ListItem
                        key={job.company}
                        align="first-line"
                        label={job.role}
                        description={
                            <VStack gap={1}>
                                <Text type="supporting" color="accent">
                                    {job.company}
                                </Text>
                                <Text type="supporting">{job.summary}</Text>
                            </VStack>
                        }
                        endContent={<Dates>{job.dates}</Dates>}
                    />
                ))}
            </List>
        </PageSection>
        <PageSection title="Education">
            <List edge="flush">
                {education.map((school) => (
                    <ListItem
                        key={school.school}
                        align="first-line"
                        label={school.school}
                        description={school.degree}
                        endContent={<Dates>{school.dates}</Dates>}
                    />
                ))}
            </List>
        </PageSection>
        <PageSection title="Skills">
            {skills.map((group) => (
                <VStack key={group.category} gap={2}>
                    <Text type="supporting" color="secondary">
                        {group.category}
                    </Text>
                    <HStack gap={1} wrap="wrap">
                        {group.items.map((item) => (
                            <Token key={item} size="sm" label={item} />
                        ))}
                    </HStack>
                </VStack>
            ))}
        </PageSection>
    </SiteLayout>
);

export default Cv;
