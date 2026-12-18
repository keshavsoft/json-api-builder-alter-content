const findInsertionPoint = (ast) => {
    const exportDecl = ast.body.find(node => node.type === "ExportDefaultDeclaration");
    if (!exportDecl) {
        throw new Error("Default export not found in AST.");
    }

    const fnBody = exportDecl.declaration?.body?.body;
    if (Array.isArray(fnBody)) {
        return {
            setBody: (nextBody) => { exportDecl.declaration.body.body = nextBody; },
            getBody: () => exportDecl.declaration.body.body,
            findInsertIndex: (body) => {
                const returnIdx = body.findIndex(node => node.type === "ReturnStatement");
                return returnIdx < 0 ? body.length : returnIdx;
            }
        };
    }

    return {
        setBody: (nextBody) => { ast.body = nextBody; },
        getBody: () => ast.body,
        findInsertIndex: (body) => body.findIndex(node => node.type === "ExportDefaultDeclaration")
    };
};

export default findInsertionPoint;
