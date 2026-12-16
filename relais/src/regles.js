// Règles de chaque tâche, tirées du guide d'expression écrite et du format officiel.
export const TACHES = {
  1: {
    nom: "Message, courriel ou lettre", min: 60, max: 120,
    but: "Raconter, décrire ou expliquer quelque chose à un destinataire dont le rôle est précisé dans la consigne.",
    regles: [
      ["forme", "Forme du message : pour un courriel, en-tête De, À et Objet ; pour une lettre ou un message, présentation adaptée"],
      ["ouverture", "Salutation adaptée, puis annonce du sujet en une ou deux phrases"],
      ["infos", "Quatre à six phrases d'informations utiles, qui répondent à chaque élément de la consigne"],
      ["echange", "Invitation à répondre ou à réagir"],
      ["fin", "Formule de fin adaptée au destinataire et signature"],
      ["registre", "Même registre du début à la fin, sans mélange de tu et de vous pour une même personne"],
    ],
  },
  2: {
    nom: "Article, blog, forum ou courrier", min: 120, max: 150,
    but: "Raconter une expérience à plusieurs lecteurs et donner ses impressions, ses opinions ou ses arguments.",
    regles: [
      ["titre", "Titre accrocheur qui résume le sujet"],
      ["intro", "Introduction de 30 à 40 mots : contexte et intérêt de l'expérience"],
      ["recit", "Développement de 60 à 80 mots : ce qui a été fait ou vu, moments marquants"],
      ["avis", "Impressions personnelles et opinion justifiée"],
      ["fin", "Conclusion de 30 à 40 mots avec bilan et recommandation ou réflexion"],
      ["liens", "Connecteurs variés et progression claire, sans répétition"],
    ],
  },
  3: {
    nom: "Synthèse de deux documents et prise de position", min: 120, max: 180,
    but: "Résumer de façon neutre deux points de vue opposés (40 à 60 mots), puis défendre son opinion (80 à 120 mots).",
    regles: [
      ["titre", "Titre qui pose le débat"],
      ["synthese", "Synthèse des idées principales des deux documents, reliées entre elles"],
      ["neutre", "Synthèse neutre : aucune opinion personnelle, aucune phrase recopiée des documents"],
      ["position", "Position personnelle annoncée clairement"],
      ["arguments", "Arguments développés avec au moins un exemple"],
      ["limite", "Limite ou contre-argument reconnu"],
      ["fin", "Conclusion"],
    ],
  },
};
export const CRITERES = ["linguistique", "pragmatique", "sociolinguistique"];
const net = (t) => String(t ?? "").normalize("NFC").replace(/[‘’ʼ]/g, "'").replace(/[«»“”"]/g, '"').replace(/[\s  ]+/g, " ").trim();
export const normaliser = (t) => net(t).toLowerCase();
export const compter = (t) => String(t ?? "").trim().split(/\s+/).filter((m) => /[\p{L}\p{N}]/u.test(m)).length;
// De, À, Objet : lignes d'en-tête d'un courriel, hors du texte compté.
export const sansEntete = (t) => {
  const l = String(t ?? "").split("\n"); let i = 0, vu = false;
  while (i < l.length && (!l[i].trim() || /^\s*(de|à|a|objet)\s*:/i.test(l[i]))) { if (l[i].trim()) vu = true; i++; }
  return vu ? l.slice(i).join("\n").trim() : String(t ?? "").trim();
};
export const cecrl = (n) => (n >= 18 ? "C2" : n >= 14 ? "C1" : n >= 10 ? "B2" : n >= 6 ? "B1" : n >= 2 ? "A2" : "A1");
export const nclc = (n) => (n >= 16 ? "10 ou plus" : n >= 14 ? "9" : n >= 12 ? "8" : n >= 10 ? "7" : n >= 7 ? "6" : n >= 6 ? "5" : n >= 4 ? "4" : "moins de 4");
