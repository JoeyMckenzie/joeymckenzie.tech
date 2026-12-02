import { Heading } from '@astryxdesign/core/Heading';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

import { SiteLayout } from '@/layouts/site-layout';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

const Error = ({ error }: Props) => (
    <SiteLayout>
        <VStack gap={3}>
            <Heading level={1}>{error.status}</Heading>
            <Text color="secondary">{error.message}</Text>
            <Link href="/" isStandalone>
                Back home
            </Link>
        </VStack>
    </SiteLayout>
);

export default Error;
