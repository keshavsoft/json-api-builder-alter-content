const insertMountNodes = ({ insertionPoint, mountNodes, objectName }) => {
    const filteredBody = insertionPoint.getBody().filter(node =>
        !(node.type === "ExpressionStatement" &&
            node.expression?.type === "CallExpression" &&
            node.expression.callee?.type === "MemberExpression" &&
            node.expression.callee.object?.name === objectName &&
            node.expression.callee.property?.name === "route")
    );

    const insertAt = insertionPoint.findInsertIndex(filteredBody);
    filteredBody.splice(insertAt, 0, ...mountNodes);
    insertionPoint.setBody(filteredBody);
};

export default insertMountNodes;
