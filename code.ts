// This plugin will open a window to prompt the user to enter a number, and
// it will then create that many rectangles on the screen.

// This file holds the main code for plugins. Code in this file has access to
// the *figma document* via the figma global object.
// You can access browser APIs in the <script> tag inside "ui.html" which has a
// full browser environment (See https://www.figma.com/plugin-docs/how-plugins-run).

// This shows the HTML page in "ui.html".
figma.showUI(__html__, {
  width: 500,
  height: 600,
  themeColors: true
});

const fetchCollections = async () => {
  return await figma.variables.getLocalVariableCollectionsAsync();
};

const getVariablesForMode = async (collectionId: string, modeId: string) => {
  // Get the collection
  const collection = await figma.variables.getVariableCollectionByIdAsync(collectionId);

  if (!collection) {
    console.log("Collection not found");
    return [];
  }

  // Get all variables in the collection
  const variables = await Promise.all(
    collection.variableIds.map(id => figma.variables.getVariableByIdAsync(id))
  );

  // Process each variable and resolve aliases
  const processedVariables = await Promise.all(
    variables
      .filter(v => v !== null)
      .map(async (variable) => {
        const value = variable!.valuesByMode[modeId];
        let processedValue = value;
        let isAlias = false;
        let aliasName = null;
        let aliasId = null;

        // Check if value is an alias (VariableAlias type)
        if (value && typeof value === 'object' && 'type' in value && value.type === 'VARIABLE_ALIAS') {
          isAlias = true;
          aliasId = value.id;

          // Resolve the alias to get its name
          const aliasedVariable = await figma.variables.getVariableByIdAsync(value.id);
          if (aliasedVariable) {
            // Get the collection name for the aliased variable
            const aliasedCollection = await figma.variables.getVariableCollectionByIdAsync(aliasedVariable.variableCollectionId);
            const collectionPrefix = aliasedCollection ? `${aliasedCollection.name}/` : '';

            aliasName = `${collectionPrefix}${aliasedVariable.name}`;
            processedValue = aliasedVariable.valuesByMode[modeId];
          }
        }

        return {
          id: variable!.id,
          name: variable!.name,
          resolvedType: variable!.resolvedType,
          value: processedValue,
          isAlias: isAlias,
          aliasName: aliasName,
          aliasId: aliasId,
          scopes: variable!.scopes
        };
      })
  );

  return processedVariables;
};

// Handle messages from the UI
figma.ui.onmessage = async (msg) => {
  if (msg.type === 'get-collections') {
    const collections = await fetchCollections();
    figma.ui.postMessage({
      type: 'collections-data',
      collections: collections.map(c => ({
        id: c.id,
        name: c.name,
        modes: c.modes.map(m => ({
          modeId: m.modeId,
          name: m.name
        }))
      }))
    });
  } else if (msg.type === 'get-variables') {
    const variables = await getVariablesForMode(msg.collectionId, msg.modeId);
    figma.ui.postMessage({
      type: 'variables-data',
      variables: variables
    });
  }
};