function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function toVariableName(folderName) {
    const normalized = folderName.replace(/[^a-zA-Z0-9]+(.)?/g, (_, next) => next ? next.toUpperCase() : "");
    return `${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}Routes`;
}

const startFunc = ({ entries, ast, importSnippetTemplate }) => {
    // 1. Inject import AST snippets for each child route
    for (const [childName, childValue] of entries) {
        const localName = toVariableName(childName);
        const fileName = typeof childValue["routes.js"] === "string" ? "routes.js" : "end-points.js";
        const importPath = `./${childName}/${fileName}`;

        ast.body = ast.body.filter(node =>
            !(node.type === "ImportDeclaration" && node.source?.value === importPath)
        );

        const importNode = deepClone(importSnippetTemplate);
        importNode.specifiers[0].local.name = localName;
        importNode.source.value = importPath;
        importNode.source.raw = JSON.stringify(importPath);

        const firstNonImport = ast.body.findIndex(node => node.type !== "ImportDeclaration");
        ast.body.splice(firstNonImport < 0 ? ast.body.length : firstNonImport, 0, importNode);
    }

    return ast;
};

export default startFunc;