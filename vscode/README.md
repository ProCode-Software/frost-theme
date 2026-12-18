# Frost Theme

An arctic, light-bluish, low-contrast VSCode theme

Inspired by [Nord](https://marketplace.visualstudio.com/items?itemName=arcticicestudio.nord-visual-studio-code)

## Screenshots

![Frost Dark](./images/preview.png)

## Building

We use [vsxtools](https://github.com/ProCode-Software/vsxtools) to build and package extensions. It allows use to use variables in theme files, which will be replaced in the output.

1. Clone the repo

```bash
git clone https://github.com/ProCode-Software/frost-theme.git
cd vscode
```

2. Install dependencies via `bun install`
3. To make changes to themes, run `bun run watch` in the theme directory. To rebuild without watching, run `bun run build`.
4. To package a theme into a VSIX, run `bun run package`.
