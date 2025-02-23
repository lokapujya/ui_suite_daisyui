# UI Suite DaisyUI 5.0.x

A site-builder friendly DaisyUI theme for Drupal, using the UI Suite approach.

Use DaisyUI directly from Drupal backoffice (layout builder, manage display,
views, blocks...).

## Requirements

This theme requires the following modules:

* UI Patterns 2
* UI Styles
* UI Skins
* UI Icons

This theme also requires the following libraries:

* Tailwind CSS 4
* DaisyUI 5
* Heroicons 2

This theme can be used with CDN hosted package of DaisyUI (version 5.0.0-beta.xxx) or by building your own package.

## Required libraries

### Default: use CDN hosted package of DaisyUI5

By default, the theme is configured to use CDN hosted package of DaisyUI (version 4.12.14) as follows: 
- inside `ui_suite_daisyui.libraries.yml` file:
```
daisyui_cdn:
  remote: https://v5.daisyui.com/
  license:
    name: MIT
    url: https://github.com/saadeghi/daisyui/blob/v5/packages/daisyui/LICENSE
    gpl-compatible: false
  css:
    theme:
      https://cdn.jsdelivr.net/npm/daisyui@5.0.0-beta.8/daisyui.css:
        { minified: true }
  js:
    https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4: {}

daisyui_themes_cdn:
  css:
    theme:
      https://cdn.jsdelivr.net/npm/daisyui@5.0.0-beta.8/themes.css:
        { minified: true }
```
- inside `ui_suite_daisyui.info.yml` file:
```
libraries:
  - ui_suite_daisyui/daisyui_cdn
  - ui_suite_daisyui/daisyui_themes_cdn
```

### Manually: install Tailwind CSS, DaisyUI with NPM
TODO

### Herocions with Asset Packagist

If you use the website Asset Packagist, the composer.json can be like:
```
{
    "require": {
        "composer/installers": "2.*",
        "oomphinc/composer-installers-extender": "2.*",
        "npm-asset/heroicons": "2.2.0"
    },
    "repositories": {
        "asset-packagist": {
            "type": "composer",
            "url": "https://asset-packagist.org"
        },
        "drupal": {
            "type": "composer",
            "url": "https://packages.drupal.org/8"
        }
    },
    "extra": {
        "installer-paths": {
            "web/libraries/{$name}": [
                "type:drupal-library",
                "type:bower-asset",
                "type:npm-asset"
            ]
        },
        "installer-types": [
            "bower-asset",
            "npm-asset"
        ]
    }
}
```

## Installation

Install as you would normally install a contributed Drupal theme. For further information, see [Installing Drupal Themes](https://www.drupal.org/docs/extending-drupal/themes/installing-themes).

## Configuration

The theme has no menu or modifiable settings on its own.

Configuration is provided by the UI Suite ecosystem modules.

## Maintainers

Current maintainer:
* Michael Fanini: [G4MBINI](https://www.drupal.org/u/g4mbini)


Supporting organization:
* Dropteam: [official website](https://www.dropteam.fr/) - [d.org company page](https://www.drupal.org/dropteam)