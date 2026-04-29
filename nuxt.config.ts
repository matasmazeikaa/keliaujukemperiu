const APP_META = {
	favicon: '/favicon.ico',
	url: 'https://keliaujukemperiu.lt',
	language: 'lt',
};

export default defineNuxtConfig({
	site: {
		url: APP_META.url,
		defaultLocale: 'lt',
	},

	runtimeConfig: {
		STRAPI_URL: process.env.STRAPI_URL,
		public: {
			siteUrl: APP_META.url,
			language: APP_META.language,
		},
	},

	nitro: {
		// baseURL: APP_META.url,
		prerender: {
			crawlLinks: true,
			failOnError: false,
		},
	},

	sitemap: {
		// keep it true for a mix of crawled + dynamic sources.
		autoLastmod: true,
		// exclude: [
		// 	'/admin/**'
		// ]
		sources: ['/api/sitemap-urls'],
	},

	// No route rules needed as migration from old wordpress routes > 6 months
	routeRules: {},
	// server side rendering
	ssr: true,

	// source directory
	srcDir: 'src',

	// alias
	alias: {
		modules: '~/modules',
	},

	css: ['~/assets/css/tailwind.css'],

	image: {
		providers: {
			localImageSharp: {
				provider: '~/providers/localImagesSharp',
				options: {
					baseURL: `${process.env.STRAPI_URL}/uploads/`,
				},
			},
		},
		provider: 'localImageSharp',
	},

	gtm: {
		id: [
			'GTM-5FZTKCQ',
			'GTM-W3FS23ZR',
		],
		defer: true,
		compatibility: false,
		nonce: '2726c7f26c',
	},

	strapi: {
		url: process.env.STRAPI_URL || 'http://127.0.0.1:1338',
	},

	// typescript
	typescript: {
		typeCheck: false,
		tsConfig: {
			compilerOptions: {
				baseUrl: './',
				forceConsistentCasingInFileNames: true,
			},
		},
	},

	// components
	components: {
		dirs: [
			{
				path: '~/components',
				pathPrefix: false,
			},
		],
	},

	// imports
	imports: {
		dirs: [
			'stores',
			'composables',
		],
	},

	delayHydration: {
		mode: 'init',
	},

	postcss: {
		plugins: {
			tailwindcss: {},
			autoprefixer: {},
		},
	},

	// modules
	modules: [
		'@nuxtjs/tailwindcss',
		'@nuxt/image',
		'@formkit/nuxt',
		'@vueuse/nuxt',
		'@nuxtjs/eslint-module',
		'@nuxtjs/strapi',
		'@nuxtjs/seo',
		'nuxt-schema-org',
		'@zadigetvoltaire/nuxt-gtm',
		'nuxt-swiper',
		[
			'@nuxtjs/google-fonts',
			{
				families: {
					Montserrat: [
						400,
						600,
					],
					'Bricolage+Grotesque': [
						500,
						600,
					],
				},
			},
		],
	],

	schemaOrg: {
		defaults: false,
	},

	eslint: {
		eslintPath: 'eslint',
	},

	// unlighthouse
	// unlighthouse: {},
});
