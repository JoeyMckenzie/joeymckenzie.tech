import { List, ListItem } from '@astryxdesign/core/List';

interface Entry {
    name: string;
    note: string;
}

/** Named things with a one-line note each, as on /uses and /colophon. */
const NameList = ({ entries }: { entries: Entry[] }) => (
    <List edge="flush" density="compact">
        {entries.map((entry) => (
            <ListItem key={entry.name} label={entry.name} description={entry.note} />
        ))}
    </List>
);

export { NameList };
export type { Entry };
