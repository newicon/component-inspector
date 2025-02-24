<!--
/**
 * Card.vue
 *
 * This is a reusable card component for Vue.js applications.
 *
 * Props:
 * - title (String): The title of the card. Default is "Card Title".
 * - description (String): The description text of the card. Default is "This is a sample card description.".
 * - imageUrl (String): The URL of the image to display in the card. Default is "https://picsum.photos/500/200".
 * - imageAlt (String): The alt text for the image. Default is "Card image".
 * - containerClass (String): Additional CSS classes to apply to the card container. Default is 'border p-4 rounded shadow-md bg-white'.
 * - titleClass (String): Additional CSS classes to apply to the card title. Default is 'text-lg font-bold pt-4'.
 * - descriptionClass (String): Additional CSS classes to apply to the card description. Default is 'text-gray-600'.
 * - imageClass (String): Additional CSS classes to apply to the card image. Default is 'w-1/2 h-auto rounded m-auto'.
 * - actions (Array): An array of action objects to display as buttons in the card. Each action object should have a 'label' (String) and a 'handler' (Function).
 *
 * Usage:
 * <Card
 *   title="Sample Card"
 *   description="This is a sample card description."
 *   imageUrl="https://example.com/image.jpg"
 *   imageAlt="Sample Image"
 *   :actions="[{ label: 'Click Me', handler: () => alert('Button clicked!') }]"
 * />
 */
-->
<script setup>
import { defineProps } from 'vue';

const props = defineProps({
	title: { type: String, default: 'Card Title' },
	description: { type: String, default: 'This is a sample card description.' },
	imageUrl: { type: String, default: 'https://picsum.photos/500/200' },
	imageAlt: { type: String, default: 'Card image' },
	containerClass: { type: String, default: 'border p-4 rounded shadow-md bg-white' },
	titleClass: { type: String, default: 'text-lg font-bold pt-4' },
	descriptionClass: { type: String, default: 'text-gray-600' },
	imageClass: { type: String, default: 'w-1/2 h-auto rounded m-auto' },
	actions: { type: Array, default: () => [] }
});
</script>

<template>
	<div :class="containerClass">
		<img v-if="imageUrl" :src="imageUrl" :alt="imageAlt" :class="imageClass" />
		<h3 :class="titleClass">{{ title }}</h3>
		<p :class="descriptionClass">{{ description }}</p>
		<div v-if="actions.length" class="mt-4">
			<button v-for="(action, index) in actions" :key="index" @click="action.handler" :class="action.class">
				{{ action.label }}
			</button>
		</div>
	</div>
</template>