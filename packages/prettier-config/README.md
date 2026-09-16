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

## Optional Plugins

These plugins are optional dependencies. Install them alongside this package and they'll be
picked up automatically; skip them and everything still works without them.

- `prettier-plugin-tailwindcss` -- sorts Tailwind CSS classes.
- `prettier-plugin-jsdoc` -- formats JSDoc comments (e.g. wraps long descriptions/tags to
  `printWidth`). Combined internally with import sorting since the two plugins can't otherwise
  coexist (see `sort-jsdoc.js`).

