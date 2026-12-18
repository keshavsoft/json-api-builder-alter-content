import { deepClone, toVariableName } from "../shared/naming.js";

const buildImportNode = ({ childName, childValue, importSnippetTemplate }) => {
    const localName = toVariableName(childName);
    const fileName = typeof childValue["routes.js"] === "string" ? "routes.js" : "end-points.js";
    const importPath = `./${childName}/${fileName}`;

    const importNode = deepClone(importSnippetTemplate);
    importNode.specifiers[0].local.name = localName;
    importNode.source.value = importPath;
    importNode.source.raw = JSON.stringify(importPath);

    return { importNode, importPath };
};

export default buildImportNode;
