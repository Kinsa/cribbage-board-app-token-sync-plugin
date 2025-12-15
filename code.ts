// This plugin will open a window to prompt the user to enter a number, and
// it will then create that many rectangles on the screen.

// This file holds the main code for plugins. Code in this file has access to
// the *figma document* via the figma global object.
// You can access browser APIs in the <script> tag inside "ui.html" which has a
// full browser environment (See https://www.figma.com/plugin-docs/how-plugins-run).

// This shows the HTML page in "ui.html".
figma.showUI(__html__);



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

fetchCollections().then(async collections => {
  console.log(collections);
  if (collections.length === 0) {
    console.log("No variable collections found.");
  } else {
    collections.forEach(collection => {
      console.log(`Collection Name: ${collection.name}, ID: ${collection.id}`);
      collection.modes.forEach(mode => {
        console.log(`Mode Name: ${mode.name}, ID: ${mode.modeId}`);
      });

    });


    const firstCollection = collections[0];
    const firstMode = firstCollection.modes[0];

    console.log(`\nFetching variables for Collection: ${firstCollection.name}, Mode: ${firstMode.name}`);
    const variables = await getVariablesForMode(firstCollection.id, firstMode.modeId);
    console.log(`Found ${variables.length} variables:`);
    variables.forEach(v => {
      console.log(`  - ${v.name} (${v.resolvedType}):`, v.value);
    });
  }
}).catch(error => {
  console.error("Error fetching variable collections:", error);
}).finally(() => {
  figma.closePlugin();
});