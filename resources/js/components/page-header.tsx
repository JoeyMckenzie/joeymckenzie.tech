import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import type { ReactNode } from 'react';

const PageHeader = ({ heading, intro, meta }: { heading: string; intro?: ReactNode; meta?: ReactNode }) => (
    <VStack gap={3}>
        <Heading level={1}>{heading}</Heading>
        {intro && <Text color="secondary">{intro}</Text>}
        {meta}
    </VStack>
);

/** A titled block of a page, such as "Work" on /now or "Experience" on /cv. */
const PageSection = ({ title, children }: { title: string; children: ReactNode }) => (
    <VStack gap={3}>
        <Heading level={2}>{title}</Heading>
        {children}
    </VStack>
);

export { PageHeader, PageSection };
