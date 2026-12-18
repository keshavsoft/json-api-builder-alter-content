import { deepClone, toRoutePath, toVariableName } from "../shared/naming.js";

const buildMountNode = ({ childName, mountSnippetTemplate }) => {
    const localName = toVariableName(childName);
    const routePath = toRoutePath(childName);

    const mountNode = deepClone(mountSnippetTemplate);
    mountNode.expression.arguments[0].value = routePath;
    mountNode.expression.arguments[0].raw = JSON.stringify(routePath);
    mountNode.expression.arguments[1].callee.name = localName;

    return mountNode;
};

export default buildMountNode;
