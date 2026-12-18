import findInsertionPoint from "./findInsertionPoint.js";
import buildMountNode from "./buildMountNode.js";
import insertMountNodes from "./insertMountNode.js";

const startFunc = ({ entries, ast, mountSnippetTemplate }) => {
    const insertionPoint = findInsertionPoint(ast);
    const objectName = mountSnippetTemplate?.expression?.callee?.object?.name ?? "routes";

    const mountNodes = entries.map(([childName]) =>
        buildMountNode({ childName, mountSnippetTemplate })
    );

    insertMountNodes({ insertionPoint, mountNodes, objectName });

    return ast;
};

export default startFunc;
