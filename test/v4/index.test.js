import test from "node:test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import hookRoutes from "../../src/index.js";

import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "json-api-builder-insert-content";

const clientRoot = path.dirname(fileURLToPath(import.meta.url));
const outputRoot = path.join(clientRoot, "output");
const sourceRoot = path.join(clientRoot, "input", "source-of-truth");
const treePath = path.join(sourceRoot, "tree.json");
const templatePath = path.join(clientRoot, "input", "source-of-truth", "templates");

const tree = JSON.parse(fs.readFileSync(treePath, "utf8"));

test("V2 orchestrator builds complete application purely via AST and astring", () => {
    createFolders({ tree, outputRoot });
    createFiles({ tree, outputRoot });
    insertContent({ tree, outputRoot, templatePath });

    const result = hookRoutes({ tree, outputRoot, sourceRoot });

    // console.log("--> V2 Complete application generated and verified at:", result);
});