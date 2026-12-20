# @allejo/prettier-config

## Usage

```bash
npm install --save-dev prettier @allejo/prettier-config
```

```js
// package.json
{
    // ...
    "prettier": "@allejo/prettier-config"
}
```

## Template files

Write a matching `.editorconfig` and `.prettierignore` into the current directory. Existing files are never overwritten.

```bash
npx @allejo/prettier-config add-template-files
```
