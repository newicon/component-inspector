export default {
	content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
	safelist: [
		{pattern: /(bg|text|border)-./}
	],
	theme: {
		extend: {
			colors: {
				primary: {
					light: '#ffe8ef',
					DEFAULT: '#F7CFD8',
					dark: '#cb7689',
				},
				secondary: {
					light: '#fefff5',
					DEFAULT: '#F4F8D3',
					dark: '#ebfc53',
				},
				accent: {
					light: '#c5eee3',
					DEFAULT: '#A6F1E0',
					dark: '#3e8676',
				},
				extra: {
					light: '#aad3d3',
					DEFAULT: '#73C7C7',
					dark: '#267373',
				}
			},
		},
	},
	plugins: [],
};
