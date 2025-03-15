# UI Suite DaisyUI Starterkit

This is a starterkit example to demonstrate how some integrations can be done
like:
- CKEditor 5 stylesheets
- Negative margins in utility classes
- Background gradients

Such configurations/integrations cannot be done in the base theme as
- not enabled in DaisyUI/TailwindCSS default compiled CSS, or
- not impossible to do in a generic way

## Usage

### Before Drupal 10.3

You can copy/paste this theme in your `themes/custom` folder to init your own
sub-theme.

You will have to:
- change the machine names of files
- change the machine names inside those files
- remove the `hidden` key in the `.info.yml` file

### From Drupal 10.3

See the
[Starterkit documentation on Drupal.org](https://www.drupal.org/docs/core-modules-and-themes/core-themes/starterkit-theme).

Example command to generate your theme:

```bash
php core/scripts/drupal generate-theme my_daisyui_theme --starterkit ui_suite_daisyui_starterkit --path themes/custom
```

## CSS

A default DaisuUI CSS file is provided. To update this file with updates to both the DaisyUI and TaildwindCSS projects

### Using NPM

#### Setup NPM
- copy/rename `package-example.json` to `package.json`
- create empty file `package-json.lock`
  > this encourages NPM packages to be installed in this folder, and not in a folder of a parent NPM project
- install packages `npm update`

#### Build CSS file using TailwindCSS command line interface
- `npm run build`
```
/*! 🌼 daisyUI 5.0.0 */
≈ tailwindcss v4.0.9

Done in 302ms
```
- ```npm run dev```to build both a CSS file file, wait, and rebuild when a file is updated

#### Build CSS file using PostCSS
- rename/copy `package-postcss-example.js` to `package.json`
- create empty file `package-json.lock`, if the file does not already exist
- install packages `npm update`

#### Build CSS file using PostCSS command line interface
- ```npm run build``` to build a minified CSS file
```
/*! 🌼 daisyUI 5.0.0 */

2:162498	⚠  Parse error on line 1:
...calc(var(--radius-field) + var(--radius-field) + var(--radius-field)))
------------------------------------------------------------------------^
Expecting end of input, "ADD", "SUB", "MUL", "DIV", got unexpected "RPAREN" [postcss-calc]
```
> _This Parse error is one of those **normal** errors. This type of error can be ignored ;-)_
- ```npm run dev```to build both a CSS file and a map file, wait, and rebuild when a file is updated

### Using Yarn

#### Setup Yarn
- `yarn set version berry`
- `echo 'nodeLinker: node-modules' >> .yarnrc.yml`
- copy/rename `package-example.json` to `package.json`
- create empty file `yarn.lock`
- install packages `yarn up`

#### Build CSS file using TailwindCSS command line interface
- `yarn run build`
```
/*! 🌼 daisyUI 5.0.0 */
≈ tailwindcss v4.0.9

Done in 302ms
```
- ```yarn run dev```to build both a CSS file file, wait, and rebuild when a file is updated

#### Build CSS file using PostCSS
- rename/copy `package-postcss-example.js` to `package.json`
- create empty file `yarn.lock`, if the file does not already exist
- install packages `yarn up`

#### Build CSS file using PostCSS command line interface
- `yarn run build` to build a minified CSS file
```
/*! 🌼 daisyUI 5.0.0 */

2:162498	⚠  Parse error on line 1:
...calc(var(--radius-field) + var(--radius-field) + var(--radius-field)))
------------------------------------------------------------------------^
Expecting end of input, "ADD", "SUB", "MUL", "DIV", got unexpected "RPAREN" [postcss-calc]
```
> _This Parse error is one of those **normal** errors. This type of error can be ignored ;-)_
- ```yarn run dev```to build both a CSS file and a map file, wait, and rebuild when a file is updated

## Update DaisyUI and/or TailwindCSS

### With NPM
- ```npm update```
- ```npm run build```

### With Yarn
- ```yarn up```
- ```yarn run build```

### Clear cache
- ```drush cache:rebuild```

## Add TailwindCSS Typography support

### Add the ```@tailwindcss/typography```

#### With NPM
- ```npm install @tailwindcss/typography```

#### With Yarn
- ```yarn add @tailwindcss/typography```

### Add TailwindCSS Typography to the project

#### Edit ```src/css/input.css```

- Add ```@plugin "@tailwindcss/typography";``` to ```src/css/input.css```

```css
/**
 * Import TailwindCSS Typography
 * - Should be placed **before** plugging in DaisyUI
 */
@plugin "@tailwindcss/typography";

/**
 * Import DaisyUI excluding DaisyUI reset.css as Tailwind already provide same mechanism (Preflight).
 * We exclude DaisyUI reset.css as it prevents style from base layer to be applied.
 */
@plugin "daisyui"{
    exclude: reset;
}
```

## Add TailwindCSS Forms support

### Add the ```@tailwindcss/forms```

#### With NPM
- ```npm install @tailwindcss/forms```

#### With Yarn
- ```yarn add @tailwindcss/forms```

### Add TailwindCSS Typography to the project

#### Edit ```src/css/input.css```

- Add ```@plugin "@tailwindcss/forms";``` to ```src/css/input.css```

```css
/**
 * Import TailwindCSS Typography
 * - Should be placed **before** plugging in DaisyUI
 */
@plugin "@tailwindcss/typography";

/**
 * Import TailwindCSS Forms
 * - Should be placed **before** plugging in DaisyUI
 */
@plugin "@tailwindcss/forms";

/**
 * Import DaisyUI excluding DaisyUI reset.css as Tailwind already provide same mechanism (Preflight).
 * We exclude DaisyUI reset.css as it prevents style from base layer to be applied.
 */
@plugin "daisyui"{
    exclude: reset;
}
```

### Update CSS

#### With NPM
- `npm run build`

#### With Yarn
- `yarn run build`

### Clear cache
- `drush cache:rebuild`

