#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const templates = {
	'.editorconfig': `root = true

[*]
indent_style = tab
indent_size = 2
end_of_line = lf
charset = utf-8
insert_final_newline = true
trim_trailing_whitespace = true

[*.{json,yml,yaml}]
indent_style = space

[*.md]
trim_trailing_whitespace = false
`,
	'.prettierignore': `node_modules
dist
build
coverage
.next
package-lock.json
pnpm-lock.yaml
yarn.lock
`,
};

if (process.argv[2] !== 'add-template-files') {
	console.error('Usage: prettier-config add-template-files');
	process.exit(1);
}

for (const [name, body] of Object.entries(templates)) {
	try {
		// 'wx' fails if the file already exists, so we never overwrite
		fs.writeFileSync(path.join(process.cwd(), name), body, { flag: 'wx' });
		console.log(`created ${name}`);
	} catch (e) {
		if (e.code !== 'EEXIST') throw e;
		console.log(`skipped ${name} (exists)`);
	}
}
