import injectImport from "./injectImport.js";
import injectMount from "./injectMount.js";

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