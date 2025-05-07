<script setup lang="ts">
import { IProperty } from '~/types';

const DEFAULT_PAGINATION = {
	page: 1,
	pageSize: 9,
};

const {
	find,
	findOne,
} = useStrapi();

const { data } = await useAsyncData(
	'news-page',
	() => findOne('news-page', {
		populate: ['deep'],
	}),
);

const pageData = computed((): any => data.value?.data.attributes);

useHead({
	title: pageData.value?.seo?.metaTitle,
	meta: [
		{
			hid: 'description',
			name: 'description',
			content: pageData.value?.seo?.metaDescription,
		},
		{
			name: 'robots',
			content: pageData.value?.seo?.robots,
		},
	],
	script: pageData.value?.seo?.schemaorg && [
		{
			innerHTML: JSON.stringify(pageData.value?.seo?.schemaorg ?? {}),
			type: 'application/json',
		},
	],
});

const { data: blogs } = await useAsyncData(
	'blogs',
	() => find<IProperty>('blogs', {
		populate: 'deep',
		pagination: {
			page: DEFAULT_PAGINATION.page,
			pageSize: DEFAULT_PAGINATION.pageSize,
		},
	}),
);

</script>

<template>
	<SectionHeroSubpage :title="pageData.title" />
	<section class="section-padding">
		<div class="container mx-auto">
			<div class="place-items-center items-baseline grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center gap-40 py-20 md:my-64">
				<BlogCard
					v-for="{
						attributes: {
							title, thumbnail, previewSubtitle, author, createdAt, slug
						}
					} in blogs?.data"
					:key="title"
					:title="title"
					:preview-subtitle="previewSubtitle"
					:author="author"
					:created-at="createdAt"
					:thumbnail="thumbnail"
					:slug="slug"
				/>
			</div>
		</div>
	</section>

	<SectionSEO
		v-if="pageData.seoSection"
		:text="pageData.seoSection"
	/>

	<GotQuestionsSection/>
</template>
