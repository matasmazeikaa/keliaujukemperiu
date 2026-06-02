/**
 * This function fetches all the dynamic URLs from the provided contentTypes (the dynamic routes strapi houses).
 * It then extracts the slugs attributes from those routes and populates a sitemap
 * @returns a flattened array of URLs where dynamic routes are populated with their slugs and lastmod dates.
 */

export default defineSitemapEventHandler(async () => {
	const runtime = useRuntimeConfig();
	const strapiUrl = runtime.STRAPI_URL || 'http://127.0.0.1:1337';

	try {
		// 1. Fetch all campers with the necessary flags
		const response: any = await $fetch(`${strapiUrl}/api/campers`, {
			query: {
				fields: [
					'slug',
					'updatedAt',
					'isForRent',
					'isForSale',
					'isCaravan',
				],
				pagination: {
					limit: -1,
				},
				publicationState: 'live',
			},
		});

		const campers = response.data || [];

		// 2. Process the data into sitemap entries
		const sitemapEntries = campers.flatMap((item: any) => {
			const attrs = item.attributes || item; // Handle Strapi v4 or v5
			const entries = [];

			if (attrs.isCaravan) {
				if (attrs.isForRent) {
					entries.push({
						loc: `/nuoma/karavanu-nuoma/${attrs.slug}`,
						lastmod: attrs.updatedAt,
					});
				}

				// If it's for sale, add the sales path
				if (attrs.isForSale) {
					entries.push({
						loc: `/prekyba/parduodami-karavanai/${attrs.slug}`,
						lastmod: attrs.updatedAt,
					});
				}
			} else {
				// If it's for rent, add the rental path
				if (attrs.isForRent) {
					entries.push({
						loc: `/nuoma/kemperiu-nuoma/${attrs.slug}`,
						lastmod: attrs.updatedAt,
					});
				}

				// If it's for sale, add the sales path
				if (attrs.isForSale) {
					entries.push({
						loc: `/prekyba/kemperiu-pardavimas/${attrs.slug}`,
						lastmod: attrs.updatedAt,
					});
				}
			}

			return entries;
		});

		// Fetch other collections
		const blogs: any = await $fetch(`${strapiUrl}/api/blogs`, {
			query: {
				fields: [
					'slug',
					'updatedAt',
				],
			},
		});

		const blogEntries = (blogs.data || []).map((post: any) => ({
			loc: `/naujienos/${post.attributes?.slug || post.slug}`,
			lastmod: post.attributes?.updatedAt || post.updatedAt,
		}));

		const gamintojai: any = await $fetch(`${strapiUrl}/api/partners`, {
			query: {
				fields: [
					'slug',
					'updatedAt',
				],
			},
		});

		const gamintojaiEntries = (gamintojai.data || []).map((post: any) => ({
			loc: `/partners/${post.attributes?.slug || post.slug}`,
			lastmod: post.attributes?.updatedAt || post.updatedAt,
		}));

		return [
			...sitemapEntries,
			...blogEntries,
			...gamintojaiEntries,
		];
	} catch (error) {
		console.error('Sitemap generation error:', error);

		return [];
	}
});
