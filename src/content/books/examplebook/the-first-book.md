---
id: idOfTheBook 
toc:
  - guerilla
  - dataanddetails
book:
  title: Osc Utrecht 
  author: Osc Utrecht team 
  rights: "CC-Zero"

  description: "A longer description of the book, this of it as the backcover. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla sed nunc enim. Vivamus eget nibh enim. Proin sed erat nulla, et pharetra massa. Ut malesuada pharetra malesuada. Aliquam at elit ut quam adipiscing accumsan. Quisque nisl lorem, adipiscing sed feugiat vel, rutrum eu arcu. Nullam aliquet metus ut lectus egestas ornare vitae quis justo. In velit odio, scelerisque sed egestas ac, cursus ac velit."

  short_description: "A very short description of the book"

  coverImage: "cover.jpg"

    #keywords[lang]
  keywords:
    en:
      - "Guide"

  #Identifiants selon les formats :
  format:
    - type: "print"
      identifiers:
        isbn: "978-2-35031-797-7"
        ean: "9782350317977"
        doi:
        ark:
        uuid:
      dimensions:
        height: "245"
        width: "280"
        spine: "27"
      weight:
        numeric_weight: "120"
        unit: "g"
      printer:
        name: "mon_imprimeur"
        country: "France"
        url: "printer site"

    - type: "epub"
      filename: "example.epub"
      url: ""
      identifiers:
        isbn: "1234567899978"
        ean: "1234567899978"
        doi:
        ark:
        uuid:
      weight:
        numeric_weight: "92"
        unit: "Mo"
      price:
        numeric_price: "0"
        currency: "euro"

    - type: pdf
      filename: ""
      url: "https://livres.louvre.fr/velour/le_louvre_guide_1912.pdf"
      identifiers:
        isbn: "1234567899999"
        ean: "1234567899999"
        doi:
        ark:
        uuid:
        # uuid : numéro unique de l’organisation. Sert pour les epub.
        #Soit aléatoire (md5)
        #soit code interne du musée (sans espaces).
      weight:
        numeric_weight: "60"
        unit: "Mo"
        #taille du fichier. Les unités sont Mo (méga-octets) ou Go (Giga-octets)
      price:
        numeric_price: "0"
        currency: "euro"
        #indiquer la monnaie en toute lettres (euro, dollar, livre sterling,...)
        #répéter si nécessaire

    - type: web
      identifiers:
        isbn: "1234567899999"
        doi: "10.57232/1234567899999"
        ark:
        uuid:
        # uuid : numéro unique de l’organisation. Sert pour les epub.
        #Soit aléatoire (md5)
        #soit code interne du musée (sans espaces).
      url: "https://livres.louvre.fr/le-musee-du-louvre"
      serverUrl: "https://livres.louvre.fr"
  accessibility:
    accessMode:
      - "textual"
      - "visual"
      - "colorDependant"
    accessModeSufficient: "textual"
    accessibilityFeatures:
      - "captions"
      - "alternativeText"
      - "longDescription"
    accessibilityHazard: "none"
    accessibilitySummary: "This publication conforms to the EPUB Accessibility specification  at WCAG Level AA."
---

