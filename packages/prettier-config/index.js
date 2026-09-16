const optionalPlugins = [];
const optionalSettings = {};

try {
	const twcss = require('prettier-plugin-tailwindcss');

	optionalPlugins.push(twcss);
} catch (_) {}

// Combines `@trivago/prettier-plugin-sort-imports` and `prettier-plugin-jsdoc`, which can't
// coexist when both simply loaded as plugins (see sort-jsdoc.js for why).
let sortImportsPlugin = require('@trivago/prettier-plugin-sort-imports');

try {
	sortImportsPlugin = require('./sort-jsdoc');
} catch (_) {}

module.exports = {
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
	...optionalSettings,
	plugins: [
		sortImportsPlugin,
		require('prettier-plugin-packagejson'),
		...optionalPlugins,
	],
};
