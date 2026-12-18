import fs from "node:fs";
import test from "node:test";
import path from "node:path";

import tree from "./tree.json" with {type: "json"};
import builderInput from "json-api-builder-input";

import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "json-api-builder-insert-content";

import alterContent from "../../../src/index.js";

const templates = builderInput?.templates;
const routesJsons = builderInput?.snippets?.routes;

const outputRoot = path.resolve("test/v8/singleLevel/output");

test("V8 orchestrator builds complete application purely via AST and astring", () => {
    fs.rmSync(outputRoot, { recursive: true, force: true });

    createFolders({ tree, outputRoot });
    createFiles({ tree, outputRoot });
    insertContent({ tree, outputRoot, templates });

    alterContent({ tree, outputRoot, routesJsons });
});