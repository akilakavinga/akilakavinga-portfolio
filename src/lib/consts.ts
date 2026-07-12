import { XIcon, GitHubIcon, LinkedInIcon, InstagramIcon } from "$features/social-icons";
import { contact } from "$lib/data.json"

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

export const iconSocials = [
  {icon: XIcon, tooltip: "Twitter", url: contact.socialLinks.twitter},
  {icon: GitHubIcon, tooltip: "GitHub", url: contact.socialLinks.github},
  {icon: LinkedInIcon, tooltip: "LinkedIn", url: contact.socialLinks.linkedin},
  {icon: InstagramIcon, tooltip: "Instagram", url: contact.socialLinks.instagram},
]
