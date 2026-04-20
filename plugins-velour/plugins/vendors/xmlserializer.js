const removeInvalidCharacters = (content) => {
  // See http://www.w3.org/TR/xml/#NT-Char for valid XML 1.0 characters
  return content.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "");
};

const serializeAttributeValue = (value) => {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
};

const serializeTextContent = (content) => {
  return content
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

const serializeAttribute = (attr) => {
  const value = attr.value;
  const prefix = attr.prefix ? `${attr.prefix}:` : "";
  return ` ${prefix}${attr.name}="${serializeAttributeValue(value)}"`;
};

const getTagName = (node) => {
  let tagName = node.tagName;
  if (node.namespaceURI === "http://www.w3.org/1999/xhtml") {
    tagName = tagName.toLowerCase();
  }
  return tagName;
};

const serializeNamespace = (node, isRootNode) => {
  const nodeHasXmlnsAttr = Array.from(node.attributes || node.attrs)
    .map((attr) => attr.name)
    .includes("xmlns");

  if (
    !nodeHasXmlnsAttr &&
    (isRootNode || node.namespaceURI !== node.parentNode?.namespaceURI)
  ) {
    return ` xmlns="${node.namespaceURI}"`;
  } else {
    return "";
  }
};

const serializeChildren = (node) => {
  return Array.from(node.childNodes)
    .map((childNode) => nodeTreeToXHTML(childNode))
    .join("");
};

const serializeTag = (node, isRootNode) => {
  let output = `<${getTagName(node)}`;
  output += serializeNamespace(node, isRootNode);

  Array.from(node.attributes || node.attrs).forEach((attr) => {
    output += serializeAttribute(attr);
  });

  if (node.childNodes.length > 0) {
    output += ">";
    output += serializeChildren(node);
    output += `</${getTagName(node)}>`;
  } else {
    output += "/>";
  }

  return output;
};

const serializeText = (node) => {
  const text = node.nodeValue || node.value || "";
  return serializeTextContent(text);
};

const serializeComment = (node) => {
  return `<!--${node.data.replace(/-/g, "&#45;")}-->`;
};

const serializeCDATA = (node) => {
  return `<![CDATA[${node.nodeValue}]]>`;
};

const nodeTreeToXHTML = (node, options = {}) => {
  const isRootNode = options.rootNode;

  switch (node.nodeName) {
    case "#document":
    case "#document-fragment":
      return serializeChildren(node);
    case "#text":
      return serializeText(node);
    case "#comment":
      return serializeComment(node);
    case "#cdata-section":
      return serializeCDATA(node);
    default:
      if (node.tagName) {
        return serializeTag(node, isRootNode);
      }
      return "";
  }
};

export const serializeToString = (node) => {
  return removeInvalidCharacters(nodeTreeToXHTML(node, { rootNode: true }));
};
