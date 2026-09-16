import { expect } from 'chai';
import dedent from 'dedent';
import * as prettier from 'prettier';

import PrettierOptions from './index.js';

describe('Expected Prettier output', () => {
	it('should order imports correctly', async () => {
		const source = dedent`
            import React from 'react';
            import ReactDOM from 'react-dom/client';
            import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
            import App from './App.tsx';
            import { FilteredJson, JsonObject } from '../contracts.ts';
            import { DisableGrammarlyProps, applyJMESPath } from '../utilities';
            import './App.css';
            import data from './something.json';
            import MyPage from '@/lib/prisma';
        `;
		const expected = dedent`
            import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
            import React from 'react';
            import ReactDOM from 'react-dom/client';
            
            import MyPage from '@/lib/prisma';
        
            import { applyJMESPath, DisableGrammarlyProps } from '../utilities';
        
            import { FilteredJson, JsonObject } from '../contracts.ts';
            import App from './App.tsx';
        
            import './App.css';
            import data from './something.json';
        `;

		const actual = await prettier.format(source, {
			parser: 'babel',
			...PrettierOptions,
		});

		expect(actual.trim()).to.equal(expected.trim());
	});

	it('should sort imports and wrap JSDoc together when prettier-plugin-jsdoc is available', async () => {
		let hasPlugin;

		try {
			await import('prettier-plugin-jsdoc');
			hasPlugin = true;
		} catch {
			hasPlugin = false;
		}

		if (!hasPlugin) {
			return;
		}

		const source = dedent`
            import React from 'react';
            import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

            /**
             * This is a very long JSDoc description that should absolutely be wrapped by prettier-plugin-jsdoc because it exceeds the configured print width.
             */
            function example() {}
        `;

		const actual = await prettier.format(source, {
			parser: 'babel',
			...PrettierOptions,
		});

		const printWidth = PrettierOptions.printWidth ?? 80;
		const longLines = actual
			.split('\n')
			.filter((line) => line.length > printWidth);

		expect(longLines).to.have.lengthOf(0);
		expect(actual.indexOf('@fortawesome')).to.be.lessThan(
			actual.indexOf("import React from 'react';"),
		);
	});
});
