// This shows the HTML page in "ui.html".
figma.showUI(__html__, {
  width: 800,
  height: 600,
  themeColors: true,
});

const fetchCollections = async () => {
  return await figma.variables.getLocalVariableCollectionsAsync();
};

const getVariablesForMode = async (collectionId: string, modeId: string) => {
  // Get the collection
  const collection = await figma.variables.getVariableCollectionByIdAsync(collectionId);

  if (!collection) {
    console.log('Collection not found');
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
      .map(async variable => {
        const value = variable!.valuesByMode[modeId];
        let processedValue = value;
        let isAlias = false;
        let aliasName = null;
        let aliasId = null;

        // Check if value is an alias (VariableAlias type)
        if (
          value &&
          typeof value === 'object' &&
          'type' in value &&
          value.type === 'VARIABLE_ALIAS'
        ) {
          isAlias = true;
          aliasId = value.id;

          // Resolve the alias to get its name
          const aliasedVariable = await figma.variables.getVariableByIdAsync(value.id);
          if (aliasedVariable) {
            // Get the collection name for the aliased variable
            const aliasedCollection = await figma.variables.getVariableCollectionByIdAsync(
              aliasedVariable.variableCollectionId
            );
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
          scopes: variable!.scopes,
        };
      })
  );

  return processedVariables;
};

// Parse hex color to RGBA object
function hexToRgba(hex: string): RGB | RGBA {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  if (cleanHex.length === 8) {
    const a = parseInt(cleanHex.substring(6, 8), 16) / 255;
    return { r, g, b, a };
  }

  return { r, g, b };
}

// Handle messages from the UI
figma.ui.onmessage = async msg => {
  if (msg.type === 'get-collections') {
    const collections = await fetchCollections();
    figma.ui.postMessage({
      type: 'collections-data',
      collections: collections.map(c => ({
        id: c.id,
        name: c.name,
        modes: c.modes.map(m => ({
          modeId: m.modeId,
          name: m.name,
        })),
      })),
    });
  } else if (msg.type === 'get-variables') {
    const variables = await getVariablesForMode(msg.collectionId, msg.modeId);
    figma.ui.postMessage({
      type: 'variables-data',
      variables: variables,
    });
  } else if (msg.type === 'sync-token') {
    try {
      await handleTokenSync(msg);
      figma.ui.postMessage({
        type: 'sync-complete',
        message: `Successfully ${msg.action}ed token: ${msg.tokenName}`,
      });
    } catch (error) {
      figma.ui.postMessage({
        type: 'sync-error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
};

interface SyncMessage {
  action: string;
  tokenName: string;
  jsonToken?: { value: string; type: string };
  figmaVar?: { id: string };
  collectionId: string;
  modeId: string;
}

async function handleTokenSync(msg: SyncMessage) {
  const { action, tokenName, jsonToken, figmaVar, collectionId, modeId } = msg;

  const collection = await figma.variables.getVariableCollectionByIdAsync(collectionId);
  if (!collection) {
    throw new Error('Collection not found');
  }

  if (action === 'add' && jsonToken) {
    // Create new variable
    const resolvedType = (jsonToken.type?.toUpperCase() || 'COLOR') as VariableResolvedDataType;
    const variable = figma.variables.createVariable(tokenName, collection, resolvedType);

    // Set the value
    const value = await parseTokenValue(jsonToken.value, jsonToken.type, collection);
    variable.setValueForMode(modeId, value);
  } else if (action === 'update' && jsonToken && figmaVar) {
    // Update existing variable
    const variable = await figma.variables.getVariableByIdAsync(figmaVar.id);
    if (!variable) {
      throw new Error('Variable not found');
    }

    const value = await parseTokenValue(jsonToken.value, jsonToken.type, collection);
    variable.setValueForMode(modeId, value);
  } else if (action === 'remove' && figmaVar) {
    // Remove variable
    const variable = await figma.variables.getVariableByIdAsync(figmaVar.id);
    if (!variable) {
      throw new Error('Variable not found');
    }

    variable.remove();
  }
}

async function parseTokenValue(
  value: string,
  type: string,
  _collection: VariableCollection
): Promise<VariableValue> {
  // Check if it's an alias reference
  if (typeof value === 'string' && value.startsWith('{') && value.endsWith('}')) {
    const aliasPath = value.slice(1, -1).replace(/\./g, '/');

    // Check all collections for the alias
    const allCollections = await figma.variables.getLocalVariableCollectionsAsync();
    for (const col of allCollections) {
      const colVariables = await Promise.all(
        col.variableIds.map(id => figma.variables.getVariableByIdAsync(id))
      );

      for (const v of colVariables) {
        if (v) {
          const varFullName = `${col.name}/${v.name}`;
          if (varFullName === aliasPath || v.name === aliasPath) {
            return { type: 'VARIABLE_ALIAS', id: v.id };
          }
        }
      }
    }

    throw new Error(`Alias reference not found: ${aliasPath}`);
  }

  // Parse direct values
  if (type === 'color' || type === 'COLOR') {
    if (typeof value === 'string' && value.startsWith('#')) {
      return hexToRgba(value);
    }
  }

  // Return value as-is for other types (STRING, FLOAT, BOOLEAN)
  return value as VariableValue;
}
