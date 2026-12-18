import findInsertionIndex from "./findInsertionIndex.js";

const insertImportNode = ({ ast, importNode, importPath }) => {
    ast.body = ast.body.filter(node =>
        !(node.type === "ImportDeclaration" && node.source?.value === importPath)
    );

    const insertAt = findInsertionIndex(ast.body);
    ast.body.splice(insertAt, 0, importNode);
};

export default insertImportNode;
