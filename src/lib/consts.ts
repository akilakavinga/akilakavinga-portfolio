import { XIcon, GitHubIcon, LinkedInIcon, InstagramIcon } from "$features/social-icons";

const IMG_URL_PREFIX = 'logos/' as const;

export const blendModes = [
	'normal',
	'multiply',
	'screen',
	'overlay',
	'darken',
	'lighten',
	'color-dodge',
	'color-burn',
	'hard-light',
	'soft-light',
	'difference',
	'exclusion',
	'hue',
	'saturation',
	'color',
	'luminosity',
	'plus-darker',
	'plus-lighter'
] as const;

export type Technology = {
	name: string;
	description: string;
	iconUrl: string;
	theme: `#${string}`;
};

export const svelte: Technology = {
	name: 'Svelte + SvelteKit',
	description: 'Javascript + SSR Framework',
	iconUrl: IMG_URL_PREFIX + 'svelte.png',
	theme: '#ff3c00'
};

export const otherTechnologies: Technology[] = [
	{
		name: 'Typescript',
		description: 'Javascript but better',
		iconUrl: IMG_URL_PREFIX + 'typescript.png',
		theme: '#2d79c7'
	},
	{
		name: 'Git',
		description: 'Version Control',
		iconUrl: IMG_URL_PREFIX + 'git.png',
		theme: '#f05030'
	},
	{
		name: 'Drizzle',
		description: 'ORM',
		iconUrl: IMG_URL_PREFIX + 'drizzle.png',
		theme: '#b6df47'
	},
	{
		name: 'Neon',
		description: 'PostgreSQL Database',
		iconUrl: IMG_URL_PREFIX + 'neon.png',
		theme: '#63f555'
	},
	{
		name: 'Turso',
		description: 'SQLite Database',
		iconUrl: IMG_URL_PREFIX + 'turso.png',
		theme: '#4ff2ce'
	},
	{
		name: 'Better-auth',
		description: 'Auth Provider',
		iconUrl: IMG_URL_PREFIX + 'better-auth-light.png',
		theme: '#ffffff'
	}
] as const;

export const iconSocials = [
  {icon: XIcon, tooltip: "Twitter"},
  {icon: GitHubIcon, tooltip: "GitHub"},
  {icon: LinkedInIcon, tooltip: "LinkedIn"},
  {icon: InstagramIcon, tooltip: "Instagram"},
]
