<script lang="ts" setup>
const {
	findOne,
	find,
} = useStrapi();

const { data } = await useAsyncData(
	'page',
	() => findOne<{hero: IHero, sections: ISection[], seo: ISeo}>('home-page', {
		populate: ['deep,100'],
	}),
);

const { data: caravans } = await useAsyncData(
	'camper-main-page',
	() => find('campers', {
		populate: 'deep',
		filters: {
			isForRent: true,
			isCaravan: false,
		},
		pagination: {
			pageSize: 3,
			page: 1,
		},
		sort: 'title:asc',
	}),
);

const { data: campers } = await useAsyncData(
	'caravan-main-page',
	() => find('campers', {
		populate: 'deep',
		filters: {
			isForSale: true,
			isCaravan: false,
		},
		pagination: {
			pageSize: 3,
			page: 1,
		},
		sort: 'title:asc',
	}),
);

const pageData = computed(() => data.value?.data.attributes);
const hero = computed(() => pageData.value.hero);

const { sectionsWithComponents } = useStrapiSection(pageData.value?.sections || []);

const sections = computed(() => sectionsWithComponents);

const seo = computed(() => pageData.value?.seo);

useHead({
	title: seo?.value?.metaTitle,
	meta: [
		{
			hid: 'description',
			name: 'description',
			content: seo?.value?.metaDescription,
		},
	],
	script: seo?.value?.schemaorg && [
		{
			innerHTML: JSON.stringify(seo?.value?.schemaorg ?? {}),
			type: 'application/json',
		},
	],
});

definePageMeta({
	layout: 'dark-header',
});
</script>

<template>
	<SectionHeroMain
		v-bind="hero"
		id="hero-section"
	/>

	<Component
		:is="section.component"
		v-for="section in sections"
		:key="section.id"
		:page-category="sections[0].pageCategory"
		v-bind="section"
	>
		{{ section.pageCategory }}
	</Component>

	<section
		class="section-padding my-80"
	>
		<div class="container mx-auto">
			<h2 class="mb-24 md:mb-64 text-h1-mobile md:text-h2">Kemperiai nuomai</h2>
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center gap-40">
				<CamperWithPricingTable
					v-for="{ attributes: camper } in campers?.data"
					:key="camper.title"
					v-bind="camper"
					is-pricing-table
					override-rent
					selected-season="seasonM"
				/>
			</div>
		</div>
	</section>

	<section
		class="section-padding my-80"
	>
		<div class="container mx-auto">
			<h2 class="mb-24 md:mb-64 text-h1-mobile md:text-h2">Kemperiai pardavimui</h2>
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center gap-40">
				<CamperWithPricingTable
					v-for="{ attributes: camper } in caravans?.data"
					:key="camper.title"
					v-bind="camper"
					is-pricing-table
					override-sale
					selected-season="seasonM"
				/>
			</div>
		</div>
	</section>

	<LazyTestimonialsSection />

	<GotQuestionsSection/>

	<SectionFAQ />
</template>
