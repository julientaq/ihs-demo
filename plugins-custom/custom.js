import qrcode from "./plugins/handling-qr.js";

export default function (eleventyConfig) {
  console.log("paa");
  //collection for credits
  eleventyConfig.addPlugin(qrcode);
}
