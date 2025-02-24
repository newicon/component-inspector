<!--
/**
 * Input.vue
 *
 * This is a reusable input component for Vue.js applications.
 *
 * Props:
 * - type (String): The type attribute of the input element. Default is "text".
 * - name (String): The name attribute of the input element. Default is "name".
 * - value (String): The value attribute of the input element. Default is an empty string.
 * - id (String): The id attribute of the input element. Default is "id".
 * - classes (String): Additional CSS classes to apply to the input element. Default is 'px-4 py-2 rounded-lg transition text-black border'.
 *
 * Emits:
 * - update:value: Emitted when the input value changes.
 *
 * Usage:
 * <Input type="email" name="email" v-model="email" id="email-input" classes="custom-class" />
 */
-->
<script setup>
import { defineProps, defineEmits } from 'vue';

const { name, type, value, id, classes } = defineProps({
	type: {
		type: String,
		default: "text",
	},
	name: {
		type: String,
		default: "name",
	},
	value: {
		type: String,
		default: '',
	},
	id: {
		type: String,
		default: 'id',
	},
	classes: {
		type: String,
		default: 'px-4 py-2 rounded-lg transition text-black border',
	},
});

const emit = defineEmits(['update:value']);

const updateValue = (event) => {
	emit('update:value', event.target.value);
};
</script>

<template>
	<input
			:class="classes"
			:type="type"
			:name="name"
			:value="value"
			:id="id"
			@input="updateValue"
			:placeholder="'Enter ' + name"
	/>
</template>