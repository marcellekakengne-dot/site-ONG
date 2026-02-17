const bouton = document.getElementById("voirplus");
const section = document.getElementById("activites");

bouton.addEventListener("click", function () {

  // Données des activités
  const activites = [
    {
      titre: "Formation complète aux compétences numériques",
      texte: "Nous organisons des formations adaptées au niveau des jeunes, allant de l'initiation à la maîtrise avancée des outils numériques...",
      image: "photo7.jpg" // ton image pour cette activité
    },
    {
      titre: "Ateliers de design graphique",
      texte: "Des sessions pratiques sont mises en place pour initier les jeunes au design visuel...",
      image: "photo8.jpg"
    },
    {
      titre: "Programme d'employabilité digitale",
      texte: "Nous accompagnons les apprenants dans leur insertion professionnelle : création de CV numériques, portfolios...",
      image: "photo9.jpg"
    }
  ];

  // Boucle création des articles
  for (let i = 0; i < activites.length; i++) {
    // Création de l'article
    const article = document.createElement("article");

    // Titre
    const h3 = document.createElement("h3");
    h3.textContent = activites[i].titre;

    // Texte
    const p = document.createElement("p");
    p.textContent = activites[i].texte;

    // Image
    const img = document.createElement("img");
    img.src = activites[i].image; 
    img.alt = activites[i].titre; 
    img.style.width = "20%";
    img.style.height = "auto"; // pour que l'image soit entière

    // Bouton int

    // Ajout dans la sectionerne (optionnel)
    const btn = document.createElement("button");
    btn.textContent = "En savoir plus";

    // Assemblage
    article.appendChild(h3);
    article.appendChild(img);
    article.appendChild(p);
    article.appendChild(btn);
    section.appendChild(article);
  }

  // Désactive le bouton après clic
  bouton.disabled = true;
});
