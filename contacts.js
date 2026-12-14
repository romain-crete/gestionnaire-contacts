// ======================
//        VARIABLES
// ======================

// carnet de contacts
const contacts = [
  {
    prenom: "John",
    nom: "DOE",
    age: 40,
    email: "john.doe@zmail.fr",
    telephone: "06-01-01-01-01",
    ville: "Orléans",
  },
  {
    prenom: "Jean",
    nom: "LEBON",
    age: 34,
    email: "jean.lebon@zmail.fr",
    telephone: "06-02-02-02-02",
    ville: "Tours",
  },
  {
    prenom: "Kevin",
    nom: "DATA",
    age: 23,
    email: "kevin.data@zmail.fr",
    telephone: "06-03-03-03-03",
    ville: "Paris",
  },
  {
    prenom: "Melvin",
    nom: "VITRO",
    age: 52,
    email: "melvin.vitro@zmail.fr",
    telephone: "06-04-04-04-04",
    ville: "Orléans",
  },
  {
    prenom: "Robert",
    nom: "PIERRE",
    age: 19,
    email: "robert.pierre@zmail.fr",
    telephone: "06-05-05-05-05",
    ville: "Blois",
  },
  {
    prenom: "Hugo",
    nom: "LEBOSS",
    age: 45,
    email: "hugo.leboss@zmail.fr",
    telephone: "06-06-06-06-06",
    ville: "Tours",
  },
  {
    prenom: "Jeane",
    nom: "FLECHE",
    age: 31,
    email: "jeane.fleche@zmail.fr",
    telephone: "06-07-07-07-07",
    ville: "Paris",
  },
  {
    prenom: "Chloe",
    nom: "MARCHAND",
    age: 27,
    email: "chloe.marchand@zmail.fr",
    telephone: "06-08-08-08-08",
    ville: "Orléans",
  },
];

// ======================
//        FONCTIONS
// ======================

// Afficher les contacts
function afficherContacts() {
  contacts.forEach((contact) => {
    console.log(contact);
  });
}

// Rechercher un contact
function rechercherContact() {
  const recherche = prompt("Entrez un nom ou prénom à rechercher :")
    .trim()
    .toLowerCase();

  const resultat = contacts.find(
    (r) =>
      r.nom.toLowerCase().includes(recherche) ||
      r.prenom.toLowerCase().includes(recherche),
  );

  if (resultat) {
    console.log("✅ Contact trouvé :");
    console.log(
      resultat.prenom +
        " " +
        resultat.nom +
        " | " +
        resultat.ville +
        " | " +
        resultat.age +
        " ans" +
        " | " +
        resultat.email +
        " | " +
        resultat.telephone,
    );
  } else {
    console.log('❌ Aucun contact trouvé pour "' + recherche + '"');
  }
}

// Filtre les contacts par ville
function filtrerParVille() {
  const saisie = prompt("Entrez le nom d'une ville :");

  if (!saisie) {
    console.log("⚠️ Filtrage annulé.");
    return;
  }

  const nomVille = saisie.trim().toLowerCase();

  const resultat = contacts.filter(
    (f) => f.ville.toLocaleLowerCase() === nomVille,
  );

  if (resultat.length !== 0) {
    console.log(
      "\n📍 Contacts à " + nomVille.trim() + " (" + resultat.length + ") :",
    );
    for (const profil of resultat) {
      console.log(
        "  " +
          profil.prenom +
          " " +
          profil.nom +
          " | " +
          profil.age +
          " ans" +
          " | " +
          profil.email,
      );
    }
  } else {
    console.log('❌ Aucune ville trouvée pour "' + nomVille + '"');
  }
}

// Lancer le menu
function lancerMenu() {
  let choix;
  do {
    // Affichage des options du menu dans la console
    console.log("===Menu===");
    console.log("1-Afficher les contacts");
    console.log("2-Rechercher un contact");
    console.log("3-Filtrer les contacts par ville");
    console.log("0-Fermer le menu");
    console.log("==========");

    // Ouverture de la fenêtre de saisie
    choix = Number(prompt("Choisissez une action "));

    // Lancement des fonctions suivant la saisie
    switch (choix) {
      case 1:
        // Afficher les contacts
        afficherContacts();
        break;

      case 2:
        // Rechercher un contact
        rechercherContact();
        break;

      case 3:
        // Filtre les contacts par ville
        filtrerParVille();
        break;

      case 0:
        // Fermer le menu
        console.log("Menu fermé");
        break;

      // erreur de saisie
      default:
        console.log("Erreur ! Veuillez saisir un nombre");
    }
  } while (choix !== 0);
}

// ======================
//        TEST
// ======================

// === Lancer le menu ===
// Décommentez la ligne suivante pour tester :
// lancerMenu();
