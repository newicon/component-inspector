<!--
/**
 * Login.vue
 *
 * This is a login form component for Vue.js applications.
 *
 * Props:
 * - containerClass (String): Additional CSS classes to apply to the container. Default is 'max-w-md mx-auto p-6 bg-white shadow-md rounded'.
 * - titleClass (String): Additional CSS classes to apply to the title. Default is 'text-xl font-bold mb-4'.
 * - labelClass (String): Additional CSS classes to apply to the labels. Default is 'block mb-2'.
 * - labelTextClass (String): Additional CSS classes to apply to the label text. Default is 'text-gray-700'.
 * - inputClass (String): Additional CSS classes to apply to the input fields. Default is 'mt-1 p-2 border rounded w-full'.
 * - buttonClass (String): Additional CSS classes to apply to the button. Default is 'px-4 py-2 bg-blue-500 text-white rounded'.
 * - title (String): The title of the login form. Default is 'Login'.
 * - emailLabel (String): The label for the email input. Default is 'Email:'.
 * - passwordLabel (String): The label for the password input. Default is 'Password:'.
 * - buttonText (String): The text for the submit button. Default is 'Login'.
 *
 * Usage:
 * <Login
 *   title="User Login"
 *   emailLabel="User Email:"
 *   passwordLabel="User Password:"
 *   buttonText="Sign In"
 * />
 */
-->
<script setup>
import { ref, defineProps } from 'vue';

const props = defineProps({
	containerClass: {
		type: String,
		default: 'max-w-md mx-auto p-6 bg-white shadow-md rounded'
	},
	titleClass: {
		type: String,
		default: 'text-xl font-bold mb-4'
	},
	labelClass: {
		type: String,
		default: 'block mb-2'
	},
	labelTextClass: {
		type: String,
		default: 'text-gray-700'
	},
	inputClass: {
		type: String,
		default: 'mt-1 p-2 border rounded w-full'
	},
	buttonClass: {
		type: String,
		default: 'px-4 py-2 bg-blue-500 text-white rounded'
	},
	title: {
		type: String,
		default: 'Login'
	},
	emailLabel: {
		type: String,
		default: 'Email:'
	},
	passwordLabel: {
		type: String,
		default: 'Password:'
	},
	buttonText: {
		type: String,
		default: 'Login'
	}
});

const email = ref('');
const password = ref('');

const handleSubmit = () => {
	alert(`Logging in with: ${email.value}`);
};
</script>

<template>
	<div :class="containerClass">
		<h2 :class="titleClass">{{ title }}</h2>
		<form @submit.prevent="handleSubmit">
			<label :class="labelClass">
				<span :class="labelTextClass">{{ emailLabel }}</span>
				<input v-model="email" type="email" required :class="inputClass" />
			</label>
			<label :class="labelClass">
				<span :class="labelTextClass">{{ passwordLabel }}</span>
				<input v-model="password" type="password" required :class="inputClass" />
			</label>
			<button type="submit" :class="buttonClass">{{ buttonText }}</button>
		</form>
	</div>
</template>