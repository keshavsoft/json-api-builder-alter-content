import injectImport from "./injectImport/index.js";
import injectMount from "./injectMount/index.js";

const startFunc = ({ entries, ast, routesJsons }) => {
    injectImport({
        entries, ast,
        importSnippetTemplate: routesJsons?.importJson
    });

    injectMount({
        entries, ast,
        mountSnippetTemplate: routesJsons?.mountJson
    });

    return ast;
};

export default startFunc;