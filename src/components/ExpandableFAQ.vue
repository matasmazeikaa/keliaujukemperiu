<template>
	<div class="expandable-faq">
		<div
			v-for="(item, index) in items"
			:key="index"
			class="faq-item"
		>
			<button
				class="faq-question"
				:class="{ 'is-active': activeIndex === index }"
				@click="toggleItem(index)"
			>
				<span class="text-h4">{{ item.question }}</span>
				<span class="icon">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<polyline
							v-if="activeIndex !== index"
							points="6 9 12 15 18 9"
						></polyline>
						<polyline
							v-else
							points="18 15 12 9 6 15"
						></polyline>
					</svg>
				</span>
			</button>
			<div
				class="faq-answer"
				:class="{ 'is-active': activeIndex === index }"
				v-html="item.answer"
			></div>
		</div>
	</div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
	items: {
		type: Array,
		required: true,
		default: () => [],
	},
});

const activeIndex = ref(null);

const toggleItem = (index) => {
	activeIndex.value = activeIndex.value === index ? null : index;
};
</script>

<style scoped>
.expandable-faq {
  max-width: 100%;
  margin: 2rem 0;
}

.faq-item {
  border-bottom: 1px solid #e2e8f0;
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 16px 0;
  text-align: left;
  font-weight: 600;
  font-size: 1.125rem;
  color: #1a202c;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.faq-question:hover {
  color: #4a5568;
}

.faq-question.is-active {
  color: #2d3748;
}

.icon {
  transition: transform 0.3s ease;
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease, padding 0.3s ease;
  padding: 0 0;
}

.faq-answer a {
    color: #3182ce;
}

.faq-answer.is-active {
  max-height: 1000px;
  padding-bottom: 1.5rem;
}

.faq-answer a {
  color: #3182ce;
  text-decoration: none;
}

.faq-answer a:hover {
  text-decoration: underline;
}
</style>
