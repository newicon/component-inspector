<script>
import { defineComponent, ref, reactive, computed, nextTick } from 'vue';
import { defineAsyncComponent } from 'vue';

export default defineComponent({
	setup() {
		const components = import.meta.glob('./components/*.vue');
		const rawComponents = import.meta.glob('./components/*.vue', { as: 'raw' });
		const loadedComponents = {};
		for (const path in components) {
			const name = path.split('/').pop().replace('.vue', '');
			loadedComponents[name] = defineAsyncComponent(components[path]);
		}

		const selectedComponent = ref(null);
		const propsData = reactive({});
		const newPropName = ref('');
		const newPropValue = ref('');
		const componentProps = reactive({});
		const docblock = ref('');
		const isWrapped = ref(false);
		const liveComponent = ref(null);

		const loadComponentProps = async () => {
			if (selectedComponent.value) {
				const component = await components[`./components/${selectedComponent.value}.vue`]();
				const props = component.default.props || {};
				componentProps.value = props;
				for (const key in props) {
					propsData[key] = props[key].default || '';
				}
			}
		};

		const extractDocblock = async (name) => {
			const rawComponent = await rawComponents[`./components/${name}.vue`]();
			const match = rawComponent.match(/\/\*\*([\s\S]*?)\*\//);
			docblock.value = match ? match[0] : 'No documentation available.';
		};

		const selectComponent = async (name) => {
			selectedComponent.value = name;
			// Reset propsData to an empty object
			Object.keys(propsData).forEach(key => delete propsData[key]);
			await loadComponentProps();
			await extractDocblock(name);
			nextTick(() => {
				liveComponent.value.scrollIntoView({ behavior: 'smooth' });
			});
		};

		const toggleDocblockWrap = () => {
			isWrapped.value = !isWrapped.value;
		};

		const docblockClass = computed(() => isWrapped.value ? 'whitespace-pre-wrap' : 'overflow-auto');

		return { components: loadedComponents, selectedComponent, propsData, newPropName, newPropValue, componentProps, docblock, loadComponentProps, selectComponent, toggleDocblockWrap, docblockClass, liveComponent };
	}
});
</script>

<template>
	<div class="flex items-center bg-primary p-5">
		<img src="/images/slider.png" class="w-20 mr-4">
		<h1 class="text-3xl font-bold">Component Playground</h1>
	</div>
	<div class="p-6 bg-secondary min-h-screen">
		<p class="text-xl font-medium mb-4">Select Component:</p>
		<div class="grid grid-cols-3 gap-4 mb-4">
			<div v-for="(component, name) in components" :key="name" @click="selectComponent(name)" class="bg-secondary-light cursor-pointer p-4 shadow-md rounded">
				<h2 class="text-xl font-semibold mb-2">{{ name }}</h2>
				<component :is="component" />
			</div>
		</div>
		<div v-if="selectedComponent" ref="liveComponent" class="p-4 bg-secondary-light shadow-md rounded">
			<h2 class="text-xl font-semibold mb-2">{{ selectedComponent }}</h2>
			<div class="border p-4 rounded bg-extra-light">
				<component :is="components[selectedComponent]" v-bind="propsData" />
			</div>
			<div class="flex my-4 gap-4">
				<div class="w-1/2 p-2 border p-4 rounded bg-extra">
					<h3 class="text-lg font-medium pb-4">Current Live Props:</h3>
					<label v-for="(value, key) in propsData" :key="key" class="block mb-2">
						<span class="text-gray-700">{{ key }}:</span>
						<input v-model="propsData[key]" class="mt-1 p-2 border rounded w-full" />
					</label>
				</div>
				<div class="w-1/2 p-2 border p-4 rounded bg-extra">
					<h3 class="text-lg font-medium pb-4">Documentation:</h3>
					<button @click="toggleDocblockWrap" class="p-2 bg-gray-200 text-white rounded float-right">
						<img src="/images/wordWrap.svg" alt="Word Wrap Toggle"/>
					</button>
					<pre :class="docblockClass" class="mb-4 font-italic font-mono text-sm">{{ docblock }}</pre>
					<ul class="hidden">
						<li v-for="(type, name) in componentProps" :key="name">
							<strong>{{ name }}</strong>: {{ type }}
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
	<div class="bg-accent text-xs text-accent-dark py-5 px-10">
		<a href="https://www.flaticon.com/free-icons/playground" title="playground icons">Playground icons created by Freepik - Flaticon</a>
	</div>
</template>