const findInsertionIndex = (body) => {
    const firstNonImport = body.findIndex(node => node.type !== "ImportDeclaration");
    return firstNonImport < 0 ? body.length : firstNonImport;
};

export default findInsertionIndex;
