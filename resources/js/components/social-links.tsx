import * as stylex from '@stylexjs/stylex';
import type { StyleXStyles } from '@stylexjs/stylex';
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';

import { colors } from '@/tokens.stylex';

const socials = [
    { label: 'GitHub', href: 'https://github.com/joeymckenzie', Icon: FaGithub },
    { label: 'X', href: 'https://x.com/_joeyMcKenzie', Icon: FaXTwitter },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/joeymckenzie', Icon: FaLinkedin },
];

const styles = stylex.create({
    row: { display: 'flex', alignItems: 'center', gap: 14 },
    link: {
        display: 'flex',
        color: { default: colors.mutedForeground, ':hover': colors.foreground },
        transitionProperty: 'color',
        transitionDuration: '150ms',
    },
});

export function SocialLinks({ size = 18, style }: { size?: number; style?: StyleXStyles }) {
    return (
        <div {...stylex.props(styles.row, style)}>
            {socials.map((social) => (
                <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    {...stylex.props(styles.link)}
                >
                    <social.Icon size={size} aria-hidden />
                </a>
            ))}
        </div>
    );
}
