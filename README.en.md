# Firple: monospaced Japanese font for programming

![Firple Sample](https://github.com/negset/Firple/raw/sample-images/sample-top.webp)

[日本語](README.md) | **English**

Firple is a monospaced font for programming with Japanese support, combining [Fira Code](https://github.com/tonsky/FiraCode) and [IBM Plex Sans JP](https://github.com/IBM/plex).

## Download

You can download the fonts from the button below.

<p><a href="https://github.com/negset/Firple/releases" target="_blank">
  <img alt="Download" src="https://img.shields.io/github/downloads/negset/Firple/total?style=for-the-badge&logo=github&color=485fc7">
</a></p>

If you find this project useful, please consider giving it a star.
Your support motivates further development!

## Features

- Extensive Glyph Coverage

  All glyphs from Fira Code are preserved as they are.  
  Japanese characters and some additional symbols are supplemented with glyphs from IBM Plex Sans JP.

  ![Extensive Glyph Coverage](https://github.com/negset/Firple/raw/sample-images/sample-extensive-glyph-set.webp)

- Adjusted Character Widths

  Half-width and full-width characters are aligned to a 1:2 width ratio.

  ![Adjusted Character Widths](https://github.com/negset/Firple/raw/sample-images/sample-adjusted-width.webp)

- Ligature Support

  Supports the programming ligatures provided by Fira Code.

  ![Ligature Support](https://github.com/negset/Firple/raw/sample-images/sample-ligatures.webp)

- 2 Font Weights

  Available in Regular and Bold weights.

  ![2 Font Weights](https://github.com/negset/Firple/raw/sample-images/sample-weight-types.webp)

- Italic Typeface

  Offers a italic typeface with Firple's original glyphs.

  ![Italic Typeface](https://github.com/negset/Firple/raw/sample-images/sample-italic-glyphs.webp)

- Slim Family

  Provides a Slim family with narrower character widths compared to Fira Code.

  ![Slim Family](https://github.com/negset/Firple/raw/sample-images/sample-family-types.webp)

- Nerd Fonts Support

  Supports the extensive glyph collection provided by [Nerd Fonts](https://www.nerdfonts.com/).

  ![Nerd Fonts Support](https://github.com/negset/Firple/raw/sample-images/sample-nerd-fonts.webp)

## OpenType Font Features

Firple supports glyph customization through OpenType features.  
You can enable the following features by changing the settings in compatible editors.  
For instructions on enabling these features in various editors, see the [Fira Code documentation](https://github.com/tonsky/FiraCode/wiki/How-to-enable-stylistic-sets).

You can also enable these features by default, when generating the fonts, using the `--freeze-features` option.

- Full-width Space Visualization (`cv33`)

  Makes full-width spaces visible to help prevent accidental insertion.

  ![cv33 Sample](https://github.com/negset/Firple/raw/sample-images/sample-feature-cv33.webp)

- Emphasized Semi-voiced Marks (`ss11`)

  Makes semi-voiced marks more prominent, making them easier to distinguish from voiced marks.

  ![ss11 Sample](https://github.com/negset/Firple/raw/sample-images/sample-feature-ss11.webp)

## Font Families

### Firple

Uses Fira Code's original Latin glyphs.  
The additional spacing gives Japanese characters a more comfortable appearance.

| Font Name          | Description                               |
| :----------------- | :---------------------------------------- |
| Firple Regular     | Fira Code Regular + IBM Plex Sans JP Text |
| Firple Italic      | Italic version of Firple Regular          |
| Firple Bold        | Fira Code Bold + IBM Plex Sans JP Bold    |
| Firple Bold Italic | Italic version of Firple Bold             |

### Firple Slim

Narrower character widths compared to Fira Code.  
This allows more characters in a single line, and provides more natural spacing for Japanese text.

| Font Name               | Description                            |
| :---------------------- | :------------------------------------- |
| Firple Slim Regular     | Narrower version of Firple Regular     |
| Firple Slim Italic      | Narrower version of Firple Italic      |
| Firple Slim Bold        | Narrower version of Firple Bold        |
| Firple Slim Bold Italic | Narrower version of Firple Bold Italic |

## Preview

You can preview how any text looks with Firple on the [official website](https://negset.com/Firple/#preview).

## License

[SIL Open Font License (OFL) Version 1.1](https://github.com/negset/Firple/blob/master/LICENSE)

## Build

- Tested Environment

  ```
  Ubuntu 24.04.3 LTS
  Python 3.12.3
  fontforge 20230101
  fonttools v4.46.0
  ttfautohint 1.8.4
  ```

- Required Packages

  ```sh
  $ apt install fontforge python3-fontforge fonttools ttfautohint
  ```

- Build Commands

  ```sh
  $ make setup
  $ make all
  ```

  Alternatively, you can run the scripts directly:

  ```sh
  $ python3 scripts/downloader.py --all
  $ python3 scripts/firple.py --all
  ```

  Run the scripts with the `--help` option to see the available command-line options.
