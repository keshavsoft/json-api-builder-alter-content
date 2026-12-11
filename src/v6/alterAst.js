import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const snippetsDir = fileURLToPath(new URL("./templates/snippets", import.meta.url));
const importSnippetPath = path.join(snippetsDir, "route-import.json");
const mountSnippetPath = path.join(snippetsDir, "route-mount.json");
const importSnippetTemplate = JSON.parse(fs.readFileSync(importSnippetPath, "utf8"));
const mountSnippetTemplate = JSON.parse(fs.readFileSync(mountSnippetPath, "utf8"));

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

const startFunc = ({ entries, ast }) => {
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

    // 2. Inject route mount AST snippets for each child route
    const routeStatements = entries.map(([childName]) => {
        const localName = toVariableName(childName);
        const routePath = toRoutePath(childName);

        const mountNode = deepClone(mountSnippetTemplate);
        mountNode.expression.arguments[0].value = routePath;
        mountNode.expression.arguments[0].raw = JSON.stringify(routePath);
        mountNode.expression.arguments[1].name = localName;
        return mountNode;
    });

    const exportIndex = ast.body.findIndex(node => node.type === "ExportDefaultDeclaration");
    if (exportIndex < 0) {
        throw new Error(`Default app export not found in AST definition: ${definitionPath}`);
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