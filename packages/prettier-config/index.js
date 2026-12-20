import sortImports from '@trivago/prettier-plugin-sort-imports';
import packageJson from 'prettier-plugin-packagejson';

const optionalPlugins = [];
const optionalSettings = {};

try {
	const twcss = await import('prettier-plugin-tailwindcss');

	optionalPlugins.push(twcss);
} catch (_) {}

export default {
	tabWidth: 2,
	useTabs: true,
	singleQuote: true,
	trailingComma: 'all',
	semi: true,
	endOfLine: 'auto',
	importOrder: [
		// library imports
		'^(?!@\\/)[^.]+?$',

		// Prefixed style imports (e.g. Next.js)
		'^@\\/[^.]+?$',

		// relative paths without extensions
		'^[./]+[^.]+$',

		// any JS/TS/JSX/TSX extensions
		'\\w.*.([jt]sx?)$',

		// any other extension
		'\\.[a-z]+$',
	],
	importOrderCaseInsensitive: true,
	importOrderParserPlugins: ['importAssertions', 'jsx', 'typescript'],
	importOrderSeparation: true,
	importOrderSortSpecifiers: true,
	overrides: [
		{
			files: ['*.json', '*.yml', '*.yaml'],
			options: { useTabs: false, tabWidth: 2 },
		},
	],
	...optionalSettings,
	plugins: [
		sortImports,
		packageJson,
		...optionalPlugins,
	],
};
