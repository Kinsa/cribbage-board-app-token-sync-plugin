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

fetchCollections().then(collections => {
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
  }
}).catch(error => {
  console.error("Error fetching variable collections:", error);
}).finally(() => {
  figma.closePlugin();
});