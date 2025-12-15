# Cribbage Board App Token Sync Plugin

This plugin can be used to keep the variables in the [Cribbage Board App Figma file](https://www.figma.com/design/VzH7RgiOq6Q2B3O73NJe36/Cribbage-Board?node-id=19-57&m=dev) in sync with the [Cribbage Board App Tokens Project](https://github.com/Kinsa/cribbage-board-app-tokens).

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

First, download Node.js which comes with NPM. This will allow you to install TypeScript and other
libraries. You can find the download link here:

https://nodejs.org/en/download/

Next, install TypeScript using the command:

npm install -g typescript

Finally, in the directory of your plugin, get the latest type definitions for the plugin API by running:

npm install --save-dev @figma/plugin-typings

If you are familiar with JavaScript, TypeScript will look very familiar. In fact, valid JavaScript code
is already valid Typescript code.

TypeScript adds type annotations to variables. This allows code editors such as Visual Studio Code
to provide information about the Figma API while you are writing code, as well as help catch bugs
you previously didn't notice.

For more information, visit https://www.typescriptlang.org/

Using TypeScript requires a compiler to convert TypeScript (code.ts) into JavaScript (code.js)
for the browser to run.

We recommend writing TypeScript code using Visual Studio code:

1. Download Visual Studio Code if you haven't already: https://code.visualstudio.com/.
2. Open this directory in Visual Studio Code.
3. Compile TypeScript to JavaScript: Run the "Terminal > Run Build Task..." menu item,
   then select "npm: watch". You will have to do this again every time
   you reopen Visual Studio Code.

That's it! Visual Studio Code will regenerate the JavaScript file every time you save.

##### Running Tests

Tests are written in Mocha + Chai and can be found in the `test/` directory. To run tests: `npm run test`.

##### Linting and Formatting

Use ESLint to check for code issues:
- `npm run lint` - Check for linting errors
- `npm run lint:fix` - Auto-fix linting errors

Use Prettier to format code:
- `npm run format` - Format all files with Prettier
- `npm run format:check` - Check if files are formatted correctly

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

## Contributing

This project is licensed under the Apache License 2.0. By contributing, you agree that your contributions will be licensed under the same license. See [LICENSE](LICENSE) for details.

## License

Copyright 2025 Kinsa Creative Incorporated

Licensed under the [Apache License 2.0](LICENSE).
