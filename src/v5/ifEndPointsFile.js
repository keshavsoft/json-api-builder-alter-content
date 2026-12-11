import fs from "node:fs";
import path from "node:path";
import { generate } from "astring";
import { parse } from "acorn";
import alterAst from "./alterAst.js";

function targetPath(outputRoot, key, parentPath) {
    const parentParts = parentPath === "" ? [] : parentPath.split(".");
    return path.join(outputRoot, ...parentParts, key);
}

const startFunc = ({ outputRoot, hookedFiles, parentPath, folderName, entries }) => {
    const parentFile = targetPath(outputRoot, "end-points.js", parentPath ? `${parentPath}.${folderName}` : folderName);
    console.log("parentFile : ", parentFile);

    if (!fs.existsSync(parentFile)) {
        throw new Error(`Parent end-points.js not found. Run insert-content first: ${parentFile}`);
    };

    // 1. Pass "utf8" so oldContent is a string, not a Buffer
    const oldContent = fs.readFileSync(parentFile, "utf8");

    // 2. Parse end-points.js using sourceType: "module"
    const ast = parse(oldContent, {
        ecmaVersion: "latest",
        sourceType: "module",
    });

    const newAst = alterAst({ hookedFiles, entries, ast });

    // 3. Serialize AST directly to JavaScript via astring
    fs.writeFileSync(parentFile, generate(newAst), "utf8");

    hookedFiles += 1;
};

export default startFunc;