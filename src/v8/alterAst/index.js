import injectImport from "./injectImport.js";
import injectMount from "./injectMount.js";

const startFunc = ({ entries, ast, importSnippetTemplate, mountSnippetTemplate }) => {
    injectImport({ entries, ast, importSnippetTemplate });
    injectMount({ entries, ast, mountSnippetTemplate });

    return ast;
};

export default startFunc;