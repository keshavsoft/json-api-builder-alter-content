import test from "node:test";
import fs from "node:fs";
import path from "node:path";
import hookRoutes from "../../src/index.js";

import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "json-api-builder-insert-content";
import { v1 as inputV1 } from "json-api-builder-input";

const sourceRoot = inputV1?.treeConfigPath;

const outputRoot = path.resolve("test/v5/output");

const tree = JSON.parse(fs.readFileSync(inputV1.treeConfigPath, "utf8"));
const templatePath = path.join(inputV1.sourceOfTruthRoot, "templates");

test("V2 orchestrator builds complete application purely via AST and astring", () => {
    createFolders({ tree, outputRoot });
    createFiles({ tree, outputRoot });
    insertContent({ tree, outputRoot, templatePath });

    const result = hookRoutes({ tree, outputRoot, sourceRoot });

    // console.log("--> V2 Complete application generated and verified at:", result);
});