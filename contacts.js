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
    age: 35,
    email: "jean.lebon@zmail.fr",
    telephone: "06-02-02-02-02",
    ville: "Tours",
  },
  {
    prenom: "Kevin",
    nom: "DATA",
    age: 40,
    email: "kevin.data@zmail.fr",
    telephone: "06-03-03-03-03",
    ville: "Paris",
  },
  {
    prenom: "Melvin",
    nom: "VITRO",
    age: 50,
    email: "melvin.vitro@zmail.fr",
    telephone: "06-04-04-04-04",
    ville: "Orléans",
  },
  {
    prenom: "Robert",
    nom: "PIERRE",
    age: 20,
    email: "robert.pierre@zmail.fr",
    telephone: "06-05-05-05-05",
    ville: "Blois",
  },
  {
    prenom: "Hugo",
    nom: "LEBOSS",
    age: 35,
    email: "hugo.leboss@zmail.fr",
    telephone: "06-06-06-06-06",
    ville: "Tours",
  },
  {
    prenom: "Jeane",
    nom: "FLECHE",
    age: 20,
    email: "jeane.fleche@zmail.fr",
    telephone: "06-07-07-07-07",
    ville: "Paris",
  },
  {
    prenom: "Chloe",
    nom: "MARCHAND",
    age: 20,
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
  const saisie = prompt("Entrez un nom ou prénom à rechercher :");

  if (!saisie) {
    console.log("⚠️ Recherche annulée.");
    return;
  }

  const recherche = saisie.trim().toLowerCase();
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

// Filtrer les contacts par ville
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
      "\n📍 Contacts à " + nomVille + " (" + resultat.length + ") :",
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

// Filtrer les contacts par age
function filtrerParAge() {
  const saisieMin = prompt(
    "Entrez la valeur minimum  pour la tranche d'age de recherche :",
  );

  const saisieMax = prompt(
    "Entrez la valeur maximum  pour la tranche d'age de recherche :",
  );
  if (!saisieMax || !saisieMin) {
    console.log("⚠️ Filtrage annulé.");
    return;
  }

  const min = Number(saisieMin);
  const max = Number(saisieMax);

  if (isNaN(min) || isNaN(max)) {
    console.log("⚠️ Veuillez entrer des nombres valides.");
    return;
  }

  const resultat = contacts.filter((f) => min <= f.age && f.age <= max);

  if (resultat.length !== 0) {
    console.log("\n📍 Contacts agés de " + min + " ans à " + max + " ans :");
    for (const profil of resultat) {
      console.log(
        "  " +
          profil.prenom +
          " " +
          profil.nom +
          " | " +
          profil.ville +
          " | " +
          profil.email,
      );
    }
  } else {
    console.log(
      "❌ Aucun contact de " + min + " ans à " + max + " ans  trouvé.",
    );
  }
}

// Trier des contacts par nom
function trierContacts() {
  const choix = Number(
    prompt(`choix du style de trie :
    1-trie nom par ordre alphabetique
    2-trie croissant par age`),
  );

  let carnetTrie;

  switch (choix) {
    case 1:
      //  1-trie nom par ordre alphabetique
      carnetTrie = [...contacts].sort((a, b) => a.nom.localeCompare(b.nom));
      console.log(`contacts triés par nom :`);
      break;

    case 2:
      //  2-trie croissant par age
      carnetTrie = [...contacts].sort((a, b) => a.age - b.age);
      console.log(`contacts trié par age en ordre croissant :`);
      break;

    default:
      console.log("Erreur ! Veuillez saisir un nombre");
      return;
  }
  carnetTrie.forEach((contact) => {
    console.log(
      "  " +
        contact.nom +
        " " +
        contact.prenom +
        " | " +
        contact.age +
        " ans" +
        " | " +
        contact.ville,
    );
  });
}

// Supprimer un contact de la liste
function supprimerContact() {
  const demande = prompt("Entrer le nom du contact à supprimer");

  if (!demande) {
    console.log("⚠️ Demande annulée.");
    return;
  }

  const nomProfil = demande.trim().toLowerCase();
  const index = contacts.findIndex((i) => i.nom.toLowerCase() === nomProfil);

  if (index === -1) {
    console.log("⚠️ Ce nom n'est pas dans la liste");
    return;
  }

  let suppression = contacts.splice(index, 1);

  console.log(`Liste mise à jour :`);
  afficherContacts();
}

// Ajouter un contact
function ajouterContact() {

  const demander = question => {
    const saisie = prompt(question);
    return saisie === null ? "" : saisie.trim();
};

console.log("\n➕ Nouveau contact :");
    const nom = demander("Nom :");
    const prenom = demander("Prénom :");
    if (!nom || !prenom) {
        console.log("⚠️ Le nom et le prénom sont obligatoires. Ajout annulé.");
        return;
    }

    const email = demander("Email :");
    const telephone = demander("Téléphone :");
    const ville = demander("Ville :");
    const ageSaisi = demander("Âge :");
    const age = Number(ageSaisi);

    if (ageSaisi === "" || isNaN(age) || age < 0) {
        console.log("⚠️ Âge invalide. Ajout annulé.");
        return;
    }

    const nouveauContact = {
        prenom: prenom,
        nom: nom,
        age: age,
        email: email,
        telephone: telephone,
        ville: ville,

    };

    contacts.push(nouveauContact);
    console.log("✅ Contact ajouté : " + prenom + " " + nom);
    console.log("Total : " + contacts.length + " contacts.");
    afficherContacts()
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
    console.log("4-Filtrer les contacts par age");
    console.log("5-Trier des contacts par nom");
    console.log("6-Supprimer un contact de la liste");
    console.log("7-Ajouter un contact")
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
        // Filtrer les contacts par ville
        filtrerParVille();
        break;

      case 4:
        // Filtrer les contacts par age
        filtrerParAge();
        break;

      case 5:
        // Trier des contacts par nom
        trierContacts();
        break;

      case 6:
        // Supprimer un contact de la liste
        supprimerContact();
        break;

      case 7:
        // Ajouter un contact
        ajouterContact()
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
// lancerMenu()




