import "https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.0.1/dist/cookieconsent.umd.js";

CookieConsent.run({
  cookie: {
    name: "cookiename_stele_1",
  },
  // onConsent: function() {
  //     if (CookieConsent.acceptedCategory("analytics")) {
  //         window._pac = window._pac || {};
  //         _pac.cookieDomain = "livres.louvre.fr";
  //         pa.setConfigurations({
  //             site: 641156,
  //             collectDomain: "fxxslpn.pa-cd.com",
  //         });
  //         pa.sendEvent("page.display", {
  //             page: "Stèles",
  //         });
  //     }
  // },
  // onChange: function({ changedCategories, changedServices }) {
  //     if (changedCategories.includes("analytics")) {
  //         if (CookieConsent.acceptedCategory("analytics")) {
  //             // Analytics category was just enabled
  //         } else {
  //             // Analytics category was just disabled
  //         }
  //
  //         if (changedServices["analytics"].includes("Google Analytics")) {
  //             if (CookieConsent.acceptedService("Google Analytics", "analytics")) {
  //                 // Google Analytics was just enabled
  //             } else {
  //                 // Google Analytics was just disabled
  //             }
  //         }
  //     }
  // },
  categories: {
    necessary: {
      enabled: true, // this category is enabled by default
      readOnly: true, // this category cannot be disabled
    },
    analytics: {
      // autoClear: {
      // cookies: [
      //     {
      //         name: /^(_ga|_gid)/,
      //     },
      // ],
      // },
    },
  },

  language: {
    default: "fr",
    translations: {
      fr: {
        consentModal: {
          title: "Chers visiteurs",
          description: `Ce site utilise des cookies déposés par le musée du Louvre ou par des tiers afin d’améliorer votre expérience de navigation et d’établir des statistiques d’utilisation. Pour plus d’information sur les finalités et pour personnaliser vos préférences par type de cookies utilisés, cliquez sur « Gérer les préférences individuelles ». À l’exception des cookies nécessaires au fonctionnement du site, vous pouvez accepter ou refuser ces cookies. Vous pouvez paramétrer vos préférences à tout moment en cliquant sur l'icône « Cookies » en bas à gauche de chaque page du site.`,
          acceptAllBtn: "Tout accepter",
          acceptNecessaryBtn: "Tout refuser (sauf cookies techniques)",
          showPreferencesBtn: "Gérer les préférences individuelles",
        },
        preferencesModal: {
          title: "Gérer les préférences individuelles",
          acceptAllBtn: "Tout accepter",
          acceptNecessaryBtn: "Tout refuser (en dehors des cookies techniques)",
          savePreferencesBtn: "Accepter les cookies sélectionnés",
          closeIconLabel: "Fermer la fenêtre modale",
          sections: [
            {
              title: "Cookie nécessaires au bon fonctionnement du site",
              description:
                "Ces cookies sont nécessaires au bon fonctionnement du site et ne peuvent être désactivés",

              //this field will generate a toggle linked to the 'necessary' category
              linkedCategory: "necessary",
            },
            {
              title: "Cookie d’analyse d’audience",
              description:
                "Les cookies de mesure d'audience permettent de générer des statistiques de fréquentation utiles à l'amélioration du site.",
              linkedCategory: "analytics",
            },
          ],
        },
      },
      en: {
        consentModal: {
          title: "We use cookies",
          description: "Cookie modal description",
          acceptAllBtn: "Accept all",
          acceptNecessaryBtn: "Reject all",
          showPreferencesBtn: "Manage Individual preferences",
        },
        preferencesModal: {
          title: "Manage cookie preferences",
          acceptAllBtn: "Accept all",
          acceptNecessaryBtn: "Reject all",
          savePreferencesBtn: "Accept current selection",
          closeIconLabel: "Close modal",
          sections: [
            {
              title: "Somebody said ... cookies?",
              description: "I want one!",
            },
            {
              title: "Strictly Necessary cookies",
              description:
                "These cookies are essential for the proper functioning of the website and cannot be disabled.",

              //this field will generate a toggle linked to the 'necessary' category
              linkedCategory: "necessary",
            },
          ],
        },
      },
    },
  },
});
