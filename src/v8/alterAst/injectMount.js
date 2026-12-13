function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function toVariableName(folderName) {
    const normalized = folderName.replace(/[^a-zA-Z0-9]+(.)?/g, (_, next) => next ? next.toUpperCase() : "");
    return `${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}Routes`;
}

function toRoutePath(folderName) {
    return `/${folderName.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`;
};

const startFunc = ({ entries, ast, mountSnippetTemplate }) => {

    // 2. Inject route mount AST snippets for each child route
    const routeStatements = entries.map(([childName]) => {
        const localName = toVariableName(childName);
        const routePath = toRoutePath(childName);

        const mountNode = deepClone(mountSnippetTemplate);
        mountNode.expression.arguments[0].value = routePath;
        mountNode.expression.arguments[0].raw = JSON.stringify(routePath);

        mountNode.expression.arguments[1] = {
            type: "CallExpression",
            callee: {
                type: "Identifier",
                name: localName
            },
            arguments: [
                {
                    type: "Identifier",
                    name: "input"
                }
            ]
        };

        return mountNode;
    });

    const exportIndex = ast.body.findIndex(node => node.type === "ExportDefaultDeclaration");
    if (exportIndex < 0) {
        throw new Error("Default app export not found in AST.");
    }

    ast.body = ast.body.filter(node =>
        !(node.type === "ExpressionStatement" &&
            node.expression?.type === "CallExpression" &&
            node.expression.callee?.type === "MemberExpression" &&
            node.expression.callee.object?.name === "app" &&
            node.expression.callee.property?.name === "route")
    );

    const refreshedExportIndex = ast.body.findIndex(node => node.type === "ExportDefaultDeclaration");
    ast.body.splice(refreshedExportIndex, 0, ...routeStatements);

    return ast;
};

export default startFunc;