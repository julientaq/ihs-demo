export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("externalLinks", function (content) {
    // Chercher tous les liens externes avec une regex
    return content.replace(
      /<a href="(https?:\/\/[^"]+)"(.*?)>/g,
      function (match, url, rest) {
        // Si le lien ne contient pas déjà target="_blank", on l'ajoute
        if (!rest.includes('target="_blank"')) {
          return `<a href="${url}"${rest} target="_blank" rel="noopener noreferrer">`;
        }
        return match; // Si le lien a déjà target="_blank", on le laisse tel quel
      },
    );
  });
}
