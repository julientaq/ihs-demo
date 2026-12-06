import QRCode from "@bmlt-enabled/qrcode-svg";

export default function (eleventyConfig) {
  eleventyConfig.addFilter("qrgen", function (data, color, background) {
    if (!data) return "";

    const qrcode = new QRCode({
      content: String(data),
      padding: 4,
      color: color ? color : "black",
      background: background ? background : "white",
      ecl: "M",
      container: "svg-viewbox",
    });

    return qrcode.svg();
  });
}
