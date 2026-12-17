import test from "node:test";
import path from "node:path";
import hookRoutes from "../../src/index.js";

import tree from "./tree.json" with {type: "json"};

import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "json-api-builder-insert-content";
import builderInput from "json-api-builder-input";

const templates = builderInput?.templates;
const routesJsons = builderInput?.snippets?.routes;

const outputRoot = path.resolve("test/v7/output");

test("V2 orchestrator builds complete application purely via AST and astring", () => {
    createFolders({ tree, outputRoot });
    createFiles({ tree, outputRoot });
    insertContent({ tree, outputRoot, templates });

    const result = hookRoutes({
        tree, outputRoot,
        routesJsons
    });

    // console.log("--> V2 Complete application generated and verified at:", result);
});