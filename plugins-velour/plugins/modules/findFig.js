// get all the figure from a content

export default function findFig(string) {
  const matches = [
    ...text.matchAll(
      /{%\s*insertFig\s+collections\.figures,\s*"([^"]+)"\s*%}/g,
    ),
  ].map((m) => m[1]);

  return matches;
}
