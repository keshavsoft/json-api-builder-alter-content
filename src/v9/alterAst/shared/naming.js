export const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

export const toVariableName = (folderName) => {
    const normalized = folderName.replace(/[^a-zA-Z0-9]+(.)?/g, (_, next) => next ? next.toUpperCase() : "");
    return `${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}Routes`;
};

export const toRoutePath = (folderName) =>
    `/${folderName.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`;
