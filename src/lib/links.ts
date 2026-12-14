import type { IconName } from '@/components/Icon.astro';

export const links: { label: string; href: string; icon: IconName }[] = [
	{ label: 'rss', href: '/rss.xml', icon: 'rss' },
	{ label: 'github', href: 'https://github.com/alexajuno', icon: 'github' },
	{ label: 'x', href: 'https://x.com/giolynx104', icon: 'x' },
	{ label: 'email', href: 'mailto:giolynx104@gmail.com', icon: 'mail' },
];
