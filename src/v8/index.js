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

const startFunc = ({ tree, outputRoot, routesJsons, endpointsJsons }) => {
    let hookedFiles = 0;
    // console.log("tree : ", tree);
    traverseFunc(tree, (folderName, folderNode, parentPath) => {
        if (folderNode === null || typeof folderNode !== "object" || Array.isArray(folderNode)) {
            return;
        }

        const entries = childRouteEntries(folderNode);

        for (const fileName of ROUTE_FILES) {
            if (typeof folderNode[fileName] === "string") {
                hookFile({
                    outputRoot, parentPath, folderName, fileName,
                    entries, routesJsons, endpointsJsons
                });

                hookedFiles += 1;
            }
        };
    });

    return { outputRoot, hookedFiles };
};

const startFunc1 = ({ tree, outputRoot, routesJsons, endpointsJsons }) => {
    let hookedFiles = 0;
    // console.log("tree : ", tree);
    traverseFunc(tree, (folderName, folderNode, parentPath) => {
        if (folderNode === null || typeof folderNode !== "object" || Array.isArray(folderNode)) {
            return;
        }

        const entries = childRouteEntries(folderNode);
        console.log("entries : ", entries);

        if (entries.length === 0) {
            return;
        }

        for (const fileName of ROUTE_FILES) {

            console.log("folderNode : ", folderNode);

            if (typeof folderNode[fileName] === "string") {

                // console.log("fileName : ", fileName);
                hookFile({
                    outputRoot, parentPath, folderName, fileName,
                    entries, routesJsons, endpointsJsons
                });

                hookedFiles += 1;
            }
        }
    });

    return { outputRoot, hookedFiles };
};

export default startFunc;