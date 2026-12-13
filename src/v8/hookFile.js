import fs from "node:fs";
import path from "node:path";
import { parse } from "acorn";
import { generate } from "astring";
import alterAst from "./alterAst/index.js";

function resolveTargetFile(outputRoot, parentPath, folderName, fileName) {
    const parentParts = parentPath === "" ? [] : parentPath.split(".");
    return path.join(outputRoot, ...parentParts, folderName, fileName);
}

export default function hookFile({ outputRoot, parentPath, folderName, fileName,
    entries, routesJsons, endpointsJsons }) {

    const targetFile = resolveTargetFile(outputRoot, parentPath, folderName, fileName);
    console.log("targetFile : ", targetFile);

    if (!fs.existsSync(targetFile)) {
        throw new Error(`Target ${fileName} not found. Run insert-content first: ${targetFile}`);
    };

    const source = fs.readFileSync(targetFile, "utf8");
    const ast = parse(source, {
        ecmaVersion: "latest",
        sourceType: "module",
    });

    const updatedAst = alterAst({
        entries, ast,
        routesJsons, endpointsJsons
    });

    fs.writeFileSync(targetFile, generate(updatedAst), "utf8");
};