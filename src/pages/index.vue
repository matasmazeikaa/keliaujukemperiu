<script lang="ts" setup>
const { findOne } = useStrapi();

const { data } = await useAsyncData(
	'page',
	() => findOne<{hero: IHero, sections: ISection[], seo: ISeo}>('home-page', {
		populate: ['deep,100'],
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

	<LazyTestimonialsSection />

	<GotQuestionsSection/>
</template>
