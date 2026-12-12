import traverseFunc from "json-traversal-core";
import ifRoutesFile from "./ifRoutesFile.js";

function childRouteEntries(folderNode) {
    return Object.entries(folderNode).filter(([name, value]) =>
        name !== "routes.js" &&
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        typeof value["routes.js"] === "string"
    );
}

function hookRoutes({ tree, outputRoot }) {
    let hookedFiles = 0;

    traverseFunc(tree, (folderName, folderNode, parentPath) => {
        if (folderNode === null || typeof folderNode !== "object" || Array.isArray(folderNode)) {
            return;
        }

        const entries = childRouteEntries(folderNode);
        if (entries.length === 0) {
            return;
        };

        if (typeof folderNode["routes.js"] === "string") {
            ifRoutesFile({ outputRoot, hookedFiles, parentPath, folderName, entries });
        };

        hookedFiles += 1;
    });

    return { outputRoot, hookedFiles };
};

export default hookRoutes;