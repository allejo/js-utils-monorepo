import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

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
});

describe('cli add-template-files', () => {
	it('creates missing files and keeps existing ones', () => {
		const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-'));
		const run = () =>
			execFileSync('node', [path.resolve('cli.js'), 'add-template-files'], { cwd: dir });

		fs.writeFileSync(path.join(dir, '.editorconfig'), 'custom');
		run();

		expect(fs.readFileSync(path.join(dir, '.editorconfig'), 'utf8')).to.equal('custom');
		expect(fs.existsSync(path.join(dir, '.prettierignore'))).to.equal(true);
	});
});
