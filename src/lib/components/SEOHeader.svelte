<script>
	import { PUBLIC_SITE_URL } from '$env/static/public';
	import Favicon from '$lib/assets/favicon.svg';
	import data from '$lib/data.json';

	const { title, description, image, name, jobTitle, sameAs } = data.seo;

	const canonicalUrl = PUBLIC_SITE_URL
	const imageUrl = PUBLIC_SITE_URL + image

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name,
		jobTitle,
		url: canonicalUrl,
		sameAs,
		knowsAbout: ['Svelte', 'SvelteKit', 'TypeScript', 'Frontend Development']
	};
</script>

<svelte:head>
	<!-- Primary -->
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />
	<link rel="icon" href={Favicon} />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:url" content={canonicalUrl} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />

	<!-- JSON-LD -->
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`}
</svelte:head>
