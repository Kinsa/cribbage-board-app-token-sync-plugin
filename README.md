# Cribbage Board App Token Sync Plugin

This plugin can be used to keep the variables in the [Cribbage Board App Figma file](https://www.figma.com/design/VzH7RgiOq6Q2B3O73NJe36/Cribbage-Board?node-id=19-57&m=dev) in sync with the design tokens in the [Cribbage Board App Tokens Project](https://github.com/Kinsa/cribbage-board-app-tokens).

## Installation

### For Team Members (No Node.js Required)

If you just want to use the plugin without modifying it:

1. Clone or download this repository
2. In Figma, go to **Plugins** → **Development** → **Import plugin from manifest**
3. Select the `manifest.json` file from this repository
4. The plugin will appear in your Figma plugins list

The compiled `code.js` file is included in the repository, so you don't need Node.js or any build tools.

#### Updating When The Plugin Changes

Updates require manually re-importing the manifest

### For Developers (Modifying the Plugin)

If you want to make changes to the plugin, you'll need Node.js to compile TypeScript:

#### Development Setup

Below are the steps to get your plugin running. You can also find instructions at:

https://www.figma.com/plugin-docs/plugin-quickstart-guide/

This plugin template uses Typescript and NPM, two standard tools in creating JavaScript applications.

First, download Node.js which comes with NPM. This will allow you to install TypeScript and other libraries. You can [download it directly](https://nodejs.org/en/download/), but we recommend using [Mise](https://mise.jdx.dev/getting-started.html) which we recommend installing via [Homebrew](https://brew.sh).

1. Install Homebrew using the one-line command from https://brew.sh
2. Install Mise using Homebrew:

    ```bash
    # sh
    brew install mise
    ```

3. Use Mise to install the project-specified version of Node.js: 

    ```bash
    # sh
    mise install
    ```

Once you have Node.js installed, install the project and its dependencies:

```bash
# sh
npm install
```

If you are familiar with JavaScript, TypeScript will look very familiar. In fact, valid JavaScript code is already valid Typescript code.

TypeScript adds type annotations to variables. This allows code editors such as Visual Studio Code to provide information about the Figma API while you are writing code, as well as help catch bugs you previously didn't notice.

For more information, visit https://www.typescriptlang.org/

Using TypeScript requires a compiler to convert TypeScript (code.ts) into JavaScript (code.js) or the browser to run.

We recommend writing TypeScript code using Visual Studio code:

1. Download Visual Studio Code if you haven't already: https://code.visualstudio.com/.
2. Open this directory in Visual Studio Code.
3. Compile TypeScript to JavaScript: Run the "Terminal > Run Build Task..." menu item,    then select "npm: watch". You will have to do this again every time you reopen Visual Studio Code.

That's it! Visual Studio Code will regenerate the JavaScript file every time you save.

##### Linting and Formatting

Use ESLint to check for code issues:

- `npm run lint` - Check for linting errors
- `npm run lint:fix` - Auto-fix linting errors

Use Prettier to format code:

- `npm run format` - Format all files with Prettier
- `npm run format:check` - Check if files are formatted correctly

##### Running Tests

Tests are written in Mocha + Chai and can be found in the `test/` directory. To run tests: `npm run test`.

##### Contributing

1. Clone the project and create a new branch
2. Install the requisite version of Node.js using Mise: `mise install`
3. Install the project: `npm install`
4. Edit: 
    - The main files are `code.ts`, `ui.html`, and `manifest.json`
    - Any reusable utilities should go in `src/` and have corresponding tests in `test/`
5. Create any unit tests for functionality using Mocha and Chai in the `test/` directory
6. Run tests: `npm run test`
7. Check linting: `npm run lint`
8. Format code: `npm run format`
9. Run `npm run build` to regenerate outputs
10. Commit; Prettier and ESLint will run automatically via the pre-commit hook to format and fix your code.
11. Push and submit a pull request to the `main` branch. Tests will run automatically; resolve any issues and re-run `npm run test` until they pass before trying to push again.

By contributing, you agree that your contributions will be licensed under the Apache License 2.0. See [LICENSE](LICENSE) for details.

## Use In Figma

From the Actions panel (`Cmd + K`) -> Plugins and Widgets choose `Cribbage Board App Token Sync`.

You will be prompted to first select a Collection and then a Mode. Once you've done so, you will see a table of all the variable names and values in that mode.

It is recommended that you first sync the primitive tokens and then the semantic tokens since the semantic tokens alias the primitive tokens.

Upload the matching `.tokens.json` file from the `tokens/` directory of the [Cribbage Board App Tokens Project](https://github.com/Kinsa/cribbage-board-app-tokens) to compare the Figma variables to the tokens. Each token will show a status badge:

- **Match** - The token exists in both Figma and the JSON file with the same value. No action needed.
- **New** - The token exists in the JSON file but not in Figma. Click "Add to Figma" to create it.
- **Updated** - The token exists in both places but the value has changed in the JSON file. Click "Update in Figma" to update it.
- **Removed** - The token exists in Figma but not in the JSON file. Click "Remove from Figma" to delete it.
- **Missing Dep** - The token references an alias that doesn't exist yet. You must first add the referenced token (usually a primitive) before you can add or update this token.

## License

Copyright 2025 Kinsa Creative Incorporated

Licensed under the [Apache License 2.0](LICENSE).
