import { colorVars } from '@astryxdesign/core/theme/tokens.stylex';
import * as stylex from '@stylexjs/stylex';
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';

const socials = [
    { href: 'https://github.com/joeymckenzie', label: 'GitHub', Icon: FaGithub },
    { href: 'https://x.com/_joeyMcKenzie', label: 'X', Icon: FaXTwitter },
    { href: 'https://linkedin.com/in/joeymckenzie', label: 'LinkedIn', Icon: FaLinkedin },
];

const styles = stylex.create({
    row: { display: 'flex', alignItems: 'center', gap: 14 },
    link: {
        display: 'flex',
        color: { default: colorVars['--color-text-secondary'], ':hover': colorVars['--color-text-primary'] },
        transitionProperty: 'color',
        transitionDuration: '150ms',
    },
});

const SocialLinks = () => (
    <div {...stylex.props(styles.row)}>
        {socials.map(({ href, label, Icon }) => (
            <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                {...stylex.props(styles.link)}
            >
                <Icon size={16} aria-hidden />
            </a>
        ))}
    </div>
);

export { SocialLinks };
