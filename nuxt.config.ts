import { url } from 'inspector';
import { resolve } from 'path';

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

	routeRules: {
		'/prekyba/kemperiai': {
			redirect: {
				to: '/prekyba/kemperiu-pardavimas',
				statusCode: 301,
			},
		},
		'/prekyba/kemperiai/:id': {
			redirect: {
				to: '/prekyba/kemperiu-pardavimas',
				statusCode: 301,
			},
		},
		'/prekyba/karavanai': {
			redirect: {
				to: '/prekyba/parduodami-karavanai',
				statusCode: 301,
			},
		},
		'/prekyba/karavanai/:id': {
			redirect: {
				to: '/prekyba/parduodami-karavanai',
				statusCode: 301,
			},
		},
		'/nuoma/kemperiai': {
			redirect: {
				to: '/nuoma/kemperiu-nuoma',
				statusCode: 301,
			},
		},
		'/nuoma/kemperiai/:id': {
			redirect: {
				to: '/nuoma/kemperiu-nuoma',
				statusCode: 301,
			},
		},
		'/nuoma/karavanai': {
			redirect: {
				to: '/nuoma/karavanu-nuoma',
				statusCode: 301,
			},
		},
		'/nuoma/karavanai/:id': {
			redirect: {
				to: '/nuoma/karavanu-nuoma',
				statusCode: 301,
			},
		},
		'/servisas': {
			redirect: {
				to: '/karavanu-ir-kemperiu-servisas',
				statusCode: 301,
			},
		},
		'/prekyba/kemperiai/carado-v132': {
			statusCode: 410,
		},
		'/prekyba/kemperiai/carado-cve-600': {
			statusCode: 410,
		},
		'/prekyba/kemperiai/hymer-bmct-600': {
			statusCode: 410,
		},
		'/download/': {
			statusCode: 410,
		},
		'/kemperiu-karavanu-nuoma/jose-llamas-l0g-rmvxjzs-unsplash/': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/burstner-726-g-limited': {
			statusCode: 410,
		},
		'/macbg/': {
			statusCode: 410,
		},
		'/burstner-naujas/dsc08669/': {
			statusCode: 410,
		},
		'/project/hymer-exsis-i-594/20220705_142049/': {
			statusCode: 410,
		},
		'/prekyba/kemperiai/hymer-bmci-680': {
			statusCode: 410,
		},
		'/nuoma/kemperiu-nuoma/burstner-726-g-limited2': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/carado-cve-600-pro': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/buerstner-limited-660': {
			statusCode: 410,
		},
		'/kemperiu-nuoma/geltona/': {
			statusCode: 410,
		},
		'/ixeo-726/dsc09088/': {
			statusCode: 410,
		},
		'/3/': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/carado-cve-600': {
			statusCode: 410,
		},
		'/prekyba/kemperiai/burstner-lyseo-690-g-harmony': {
			statusCode: 410,
		},
		'/susikomplektuokite/carado/': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/hymer-bmci-680': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/burster-delfin-726-g': {
			statusCode: 410,
		},
		'/nuoma/karavanu-nuoma/buerstner-premio-life-480-tl': {
			statusCode: 410,
		},
		'/ixeo-726/': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/carado-v132': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/carado-t447': {
			statusCode: 410,
		},
		'/nuoma/kemperiai/hymer-bmct-600': {
			statusCode: 410,
		},
		'/prekyba/karavanai/burstner-premio-plus-440-tk': {
			statusCode: 410,
		},
		'/apie-mus/a03/': {
			statusCode: 410,
		},
		'/prekyba/kemperiai/burstner-726-g-limited': {
			statusCode: 410,
		},
		'/nuomojamas-automobilis-1/': {
			statusCode: 410,
		},
		'/nuoma/karavanai/burstner-premio-plus-440-tk': {
			statusCode: 410,
		},
		'/susikomplektuokite/burstner': {
			statusCode: 410,
		},
		'/ixeo-726/patogus-ilipimas-plac-durys-2/': {
			statusCode: 410,
		},
		'/kemperiu-karavanu-nuoma/zoi-palla-q-sr9jigw4o-unsplash/': {
			statusCode: 410,
		},
		'/kemperiu-karavanu-nuoma/blair-fraser-kfru8cu2crg-unsplash/': {
			statusCode: 410,
		},
		'/bagazine/': {
			statusCode: 410,
		},
		'/nuoma/kemperiu-nuoma/buerstner-delfin': {
			statusCode: 410,
		},
		'/project/burstner-premio-plus-440tk/20190427_134626/': {
			statusCode: 410,
		},
		'/project/2019m-gamybos-burstner-ixeo-time-726g/20220917_173816-2/': {
			statusCode: 410,
		},
		'/photodune-1544745-office-m-1/': {
			statusCode: 410,
		},
		'/client/movera/logo/': {
			statusCode: 410,
		},
		'/burstner-726g-2015/dsc08642/': {
			statusCode: 410,
		},
		'/workflow-with-new-technologies/': {
			statusCode: 410,
		},
		'/ss/': {
			statusCode: 410,
		},
		'/project/hymer-t-gl-598/1-foto-travelvan_ed30_t620g-tituline/': {
			statusCode: 410,
		},
		'/ixeo-726/signaliz-2/': {
			statusCode: 410,
		},
		'/kemperiu-karavanu-nuoma/sara-darcaj-dl7qfper7jk-unsplash/': {
			statusCode: 410,
		},
		'/admin': {
			statusCode: 410,
		},
		'/bailey/': {
			statusCode: 410,
		},
		'/tag-portfolio/kemperis/': {
			statusCode: 410,
		},
		'/2018-burstner-premio-plus-440tk/20220927_131231-3/': {
			statusCode: 410,
		},
		'/susikomplektuokite': {
			statusCode: 410,
		},
		'/ixeo-726/stogas-2/': {
			statusCode: 410,
		},
		'/sprite/bitte-schlagwortbaum-ausfullen-danke/': {
			statusCode: 410,
		},
		'/kemperiu-karavanu-nuoma/katie-moum-wwukjjlkade-unsplash/': {
			statusCode: 410,
		},
		'/tag-portfolio/karavanas/': {
			statusCode: 410,
		},
		'/project/burstner-premio-plus-440tk/': {
			statusCode: 410,
		},
		'/project/hymer-exsis-i-594/': {
			statusCode: 410,
		},
		'/burstner-premio/20140311_174151/': {
			statusCode: 410,
		},
		'/background-2/': {
			statusCode: 410,
		},
		'/free-wallpaper-19/': {
			statusCode: 410,
		},
		'/hobby-excellent-2008m/': {
			statusCode: 410,
		},
		'/susikomplektuokite/hymer/': {
			statusCode: 410,
		},
		'/kemperiu-nuoma/ixeo-time-fifty-five-it-726-aussen_web-4/': {
			statusCode: 410,
		},
		'/nuoma/kemperiu-nuoma/hymer-bmci-680/': {
			statusCode: 410,
		},
		'/prekyba/parduodami-karavanai/buerstner-premio-life-480-tl': {
			statusCode: 410,
		},
		'/burstner-710g/ixeo-time-fifty-five-it-726-aussen-2_web/': {
			statusCode: 410,
		},
		'/surf-wallpaper-dion-agius-dj-struntz-water-surfing/': {
			statusCode: 410,
		},
		'/needhelp-2/': {
			statusCode: 410,
		},
		'/project/burstner-ixeo-time-710g/dsc09370/': {
			statusCode: 410,
		},
		'/burstner-710g/imag1262/': {
			statusCode: 410,
		},
		'/photodune-658305-portrait-of-a-good-looking-african-american-business-man-s7-300x247/': {
			statusCode: 410,
		},
		'/burstner-premio/': {
			statusCode: 410,
		},
		'/new-york-hd-wallpaper-of-cities/': {
			statusCode: 410,
		},
		'/burstner-naujas/isplanavimas/': {
			statusCode: 410,
		},
	},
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
