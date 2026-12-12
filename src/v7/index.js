import traverseFunc from "json-traversal-core";
import hookFile from "./hookFile.js";

const ROUTE_FILES = ["routes.js", "end-points.js"];

function getRouteFile(folderNode) {
    return ROUTE_FILES.find(fileName => typeof folderNode[fileName] === "string");
}

function childRouteEntries(folderNode) {
    return Object.entries(folderNode).filter(([name, value]) =>
        !ROUTE_FILES.includes(name) &&
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        Boolean(getRouteFile(value))
    );
};

const startFunc = ({ tree, outputRoot, importSnippetTemplate, mountSnippetTemplate }) => {
    let hookedFiles = 0;

    traverseFunc(tree, (folderName, folderNode, parentPath) => {
        if (folderNode === null || typeof folderNode !== "object" || Array.isArray(folderNode)) {
            return;
        }

        const entries = childRouteEntries(folderNode);
        if (entries.length === 0) {
            return;
        }

        for (const fileName of ROUTE_FILES) {
            if (typeof folderNode[fileName] === "string") {
                hookFile({ outputRoot, parentPath, folderName, fileName, entries, importSnippetTemplate, mountSnippetTemplate });
                hookedFiles += 1;
            }
        }
    });

    return { outputRoot, hookedFiles };
};

export default startFunc;