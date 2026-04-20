//markdown it replacements for french type

import mir from "markdown-it-replace-it";

//espaces fines &#x202F;

mir.replacements.push({
  name: "double ponctuation ? ! ;",
  html: true,
  re: /\s([\?\!\;])/g,
  sub: "&#x202F;$1",
  default: true,
});

mir.replacements.push({
  name: "guillemets FR ouvrants «",
  html: true,
  re: /(«)\s/g,
  sub: "$1&#x202F;",
  default: true,
});

mir.replacements.push({
  name: "guillemets FR fermants »",
  html: true,
  re: /\s(»)/g,
  sub: "&#x202F;$1",
  default: true,
});

mir.replacements.push({
  name: "séparateur de milliers",
  html: true,
  re: /(?<=[0-9])\s(?=[0-9]{1,3})/gi,
  sub: "&#x202F;",
  default: true,
});

mir.replacements.push({
  name: "pourcentage %",
  html: true,
  re: /\s(\%)/g,
  sub: "&#x202F;$1",
  default: true,
});

// remplacements spécifiques muséeologie fig. cat. vol. p.

mir.replacements.push({
  name: "fig.",
  html: true,
  re: /(fig\.)\s(?=[0-9])/gi,
  sub: "$1&#x202F;",
  default: true,
});

mir.replacements.push({
  name: "cat.",
  html: true,
  re: /(cat\.)\s(?=[0-9])/gi,
  sub: "$1&#x202F;",
  default: true,
});

mir.replacements.push({
  name: "vol.",
  html: true,
  re: /(vol\.)\s/gi,
  sub: "$1&#x202F;",
  default: true,
});

mir.replacements.push({
  name: "p.",
  html: true,
  re: /(p\.)\s(?=[0-9])/gi,
  sub: "$1&#x202F;",
  default: true,
});

mir.replacements.push({
  name: "pl.",
  html: true,
  re: /(pl\.)\s/gi,
  sub: "$1&#x202F;",
  default: true,
});

mir.replacements.push({
  name: "nº",
  html: true,
  re: /(nº)\s(?=[0-9])/gi,
  sub: "$1&#x202F;",
  default: true,
});

// les deux règles sur n^o^ ne fonctionnent pas :

mir.replacements.push({
  name: "n^o^",
  html: true,
  re: /(n\^o\^)\s/gi,
  sub: "$1&#x202F;",
  default: true,
});

mir.replacements.push({
  name: "n<sup>o</sup>",
  html: true,
  re: /(o\<\/sup\>)\s/g,
  sub: "$1&#x202F;",
  default: true,
});

//espaces insécables &#x00A0;

mir.replacements.push({
  name: "double ponctuation :",
  html: true,
  re: /\s(\:)/g,
  sub: "&#x00A0;$1",
  default: true,
});

//curly single quote

mir.replacements.push({
  name: "apostrophe courbe",
  html: true,
  re: /\'/g,
  sub: "’",
  default: true,
});

//curly quotes

mir.replacements.push({
  name: "guillemet courbe ouvrant",
  html: true,
  re: /\"(\w)/g,
  sub: "“$1",
  default: true,
});

mir.replacements.push({
  name: "guillemet courbe fermant",
  html: true,
  re: /(\w)\"/g,
  sub: "$1”",
  default: true,
});

// oublis d'espaces fines &#x202F;

mir.replacements.push({
  name: "guillemets FR ouvrants «",
  html: true,
  re: /(«)(\w)/g,
  sub: "$1&#x202F;$2",
  default: true,
});

mir.replacements.push({
  name: "guillemets FR fermants »",
  html: true,
  re: /(\w)(»)/g,
  sub: "$1&#x202F;$2",
  default: true,
});

export default mir;
