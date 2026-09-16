// `@trivago/prettier-plugin-sort-imports` sorts imports in its `preprocess` step (text -> text)
// and doesn't touch `parse`. `prettier-plugin-jsdoc` rewrites comments during `parse`. Both
// plugins register their own `babel`/`flow`/`typescript` parsers though, and Prettier only ever
// uses the last-registered parser for a given name -- so loading both normally means one of them
// gets silently ignored, with no error. This module chains the two by hand: trivago's preprocess
// runs first to sort imports, then jsdoc's (parse + preprocess) runs on the sorted text.
const trivago = require('@trivago/prettier-plugin-sort-imports');
const jsdoc = require('prettier-plugin-jsdoc');

const parsers = { ...jsdoc.parsers };

for (const name of ['babel', 'flow', 'typescript']) {
	const jsdocParser = parsers[name];
	const trivagoPreprocess = trivago.parsers[name].preprocess;

	parsers[name] = {
		...jsdocParser,
		preprocess: (text, options) =>
			jsdocParser.preprocess(trivagoPreprocess(text, options), options),
	};
}

// jsdoc doesn't support Vue; keep trivago's vue parser as-is.
parsers.vue = trivago.parsers.vue;

module.exports = {
	name: '@allejo/prettier-config/sort-jsdoc',
	parsers,
	options: { ...trivago.options, ...jsdoc.options },
	defaultOptions: jsdoc.defaultOptions,
};
