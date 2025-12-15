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

  // Return variables with their values for the specific mode
  return variables
    .filter(v => v !== null)
    .map(variable => ({
      id: variable!.id,
      name: variable!.name,
      resolvedType: variable!.resolvedType,
      value: variable!.valuesByMode[modeId],
      scopes: variable!.scopes
    }));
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