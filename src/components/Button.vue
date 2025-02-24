<!--
/**
 * Button.vue
 *
 * This is a reusable button component for Vue.js applications.
 *
 * Props:
 * - label (String): The text to display on the button. Default is "Click Me".
 * - type (String): The type attribute of the button element. Default is "button".
 * - classes (String): Additional CSS classes to apply to the button. Default is 'bg-gray-200 hover:bg-gray-400 px-4 py-2 rounded-lg transition text-black'.
 *
 * Usage:
 * <Button label="Submit" type="submit" classes="bg-blue-500 hover:bg-blue-700 text-white" />
 */
-->
<script setup>
defineProps({
	label: {
		type: String,
		default: "Click Me",
	},
	type: {
		type: String,
		default: "button",
	},
	classes: {
		type: String,
		default: 'bg-gray-200 hover:bg-gray-400 px-4 py-2 rounded-lg transition text-black',
	},
});
</script>

<template>
	<button
			:class="classes"
			:type="type"
	>
		{{ label }}
	</button>
</template>