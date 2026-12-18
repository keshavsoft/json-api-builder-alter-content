import buildImportNode from "./buildImportNode.js";
import insertImportNode from "./insertImportNode.js";

const startFunc = ({ entries, ast, importSnippetTemplate }) => {
    for (const [childName, childValue] of entries) {
        const { importNode, importPath } = buildImportNode({
            childName,
            childValue,
            importSnippetTemplate
        });

        insertImportNode({ ast, importNode, importPath });
    }

    return ast;
};

export default startFunc;
