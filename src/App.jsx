import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Star,
  BookOpen,
  Gamepad2,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Clock,
  Glasses,
  Type,
  Palette,
  Users,
  MessageCircleQuestion,
  ChevronRight,
  Award,
  Lightbulb,
  FileText,
  X,
  Image as ImageIcon,
  Info,
} from "lucide-react";

// --- DONNÉES DES 6 LEÇONS ---

const LESSONS = [
  {
    id: "temps",
    title: "Passé, présent, futur",
    subtitle: "Quand se passe l'action ?",
    icon: Clock,
    color: "from-amber-400 to-orange-500",
    bgLight: "bg-amber-50",
    borderLight: "border-amber-200",
    textDark: "text-amber-900",
    badge: "Jaune • Bleu • Vert",
    sheetFile: "public/fiches/passe-present-futur.jpg",
    sheetUrl: "/fiches/passe-present-futur.jpg",
  },
  {
    id: "verbe_negation",
    title: "Le verbe & la négation",
    subtitle: "Les lunettes ne... pas !",
    icon: Glasses,
    color: "from-rose-400 to-pink-500",
    bgLight: "bg-rose-50",
    borderLight: "border-rose-200",
    textDark: "text-rose-900",
    badge: "Action + Lunettes",
    sheetFile: "public/fiches/verbe-negation.jpg",
    sheetUrl: "/fiches/verbe-negation.jpg",
  },
  {
    id: "phrase_maj",
    title: "Majuscule, point & mots",
    subtitle: "Séparer et compter les mots",
    icon: Type,
    color: "from-sky-400 to-blue-500",
    bgLight: "bg-sky-50",
    borderLight: "border-sky-200",
    textDark: "text-sky-900",
    badge: "A... . • Lignes",
    sheetFile: "public/fiches/majuscule-point.jpg",
    sheetUrl: "/fiches/majuscule-point.jpg",
  },
  {
    id: "gn",
    title: "Le groupe nominal (GN)",
    subtitle: "Déterminant, nom & adjectif",
    icon: Palette,
    color: "from-violet-400 to-purple-500",
    bgLight: "bg-violet-50",
    borderLight: "border-violet-200",
    textDark: "text-violet-900",
    badge: "Orange • Bleu • Violet",
    sheetFile: "public/fiches/groupe-nominal.jpg",
    sheetUrl: "/fiches/groupe-nominal.jpg",
  },
  {
    id: "pronoms",
    title: "Les pronoms sujets",
    subtitle: "il, ils, elle, elles",
    icon: Users,
    color: "from-emerald-400 to-teal-500",
    bgLight: "bg-emerald-50",
    borderLight: "border-emerald-200",
    textDark: "text-emerald-900",
    badge: "Remplacer le sujet",
    sheetFile: "public/fiches/pronoms-sujets.jpg",
    sheetUrl: "/fiches/pronoms-sujets.jpg",
  },
  {
    id: "types_phrases",
    title: "Types de phrases",
    subtitle: "Point, question ou ordre ?",
    icon: MessageCircleQuestion,
    color: "from-indigo-400 to-blue-600",
    bgLight: "bg-indigo-50",
    borderLight: "border-indigo-200",
    textDark: "text-indigo-900",
    badge: ". • ? • !",
    sheetFile: "public/fiches/types-phrases.jpg",
    sheetUrl: "/fiches/types-phrases.jpg",
  },
];

// --- EXERCICES MODULE 1 : PASSÉ, PRÉSENT, FUTUR ---
const TEMPS_EXERCISES = [
  {
    sentence: "La dernière fois, j'ai trouvé une idée originale.",
    answer: "passe",
    hint: "Regarde les mots « La dernière fois » et « j'ai trouvé » : c'est déjà fini !",
  },
  {
    sentence: "En ce moment, les aigles volent dans le ciel.",
    answer: "present",
    hint: "« En ce moment » montre que cela se passe maintenant.",
  },
  {
    sentence: "Après la leçon de grammaire, les élèves sortiront dans la cour.",
    answer: "futur",
    hint: "« Après » et « sortiront » : ce n'est pas encore arrivé, c'est plus tard !",
  },
  {
    sentence: "Cet hiver, nous glisserons avec nos patins.",
    answer: "futur",
    isCetHiver: true,
    hint: "« Cet hiver » parle d'un moment qui n'est pas encore arrivé, et « glisserons » est conjugué au futur (radical glisser- + terminaison -ons) !",
  },
  {
    sentence: "Avant d'aller à l'école, Kali a caché un papier dans sa poche.",
    answer: "passe",
    hint: "« Avant » et « a caché » : l'action est déjà terminée.",
  },
  {
    sentence: "Maintenant, nous jouons contre l'équipe des bleus.",
    answer: "present",
    hint: "« Maintenant », c'est tout de suite !",
  },
  {
    sentence:
      "La semaine dernière, le maitre n'était pas content de notre travail.",
    answer: "passe",
    hint: "« La semaine dernière » montre que c'est déjà passé !",
  },
  {
    sentence: "Après, les élèves devront écouter les consignes.",
    answer: "futur",
    hint: "« Après » et « devront » montrent que cela se passera plus tard !",
  },
  {
    sentence: "Dans le futur, toutes les voitures seront électriques.",
    answer: "futur",
    hint: "« Dans le futur » et « seront » : cela arrivera plus tard !",
  },
  {
    sentence: "Aujourd'hui, le ciel est gris et nuageux.",
    answer: "present",
    hint: "« Aujourd'hui », c'est maintenant, c'est du présent !",
  },
];

const TEMPS_MATCH = [
  { start: "Hier", end: "la fée a transformé le prince.", time: "passe" },
  { start: "Maintenant", end: "il pédale sur son vélo.", time: "present" },
  { start: "Aujourd'hui", end: "je prépare ma dictée.", time: "present" },
  {
    start: "Ensuite",
    end: "nous passerons la journée à la mer.",
    time: "futur",
  },
];

// --- EXERCICES MODULE 2 : VERBE & NÉGATION ---
const FIND_VERB_EXERCISES = [
  {
    sentence: "Vous ne parlez pas dans le rang.",
    verb: "parlez",
    hint: "Le mot coincé entre « ne » et « pas » !",
  },
  {
    sentence: "Demain, la maitresse ne sera pas remplacée.",
    verb: "sera",
    hint: "Regarde entre « ne » et « pas ».",
  },
  {
    sentence: "Mon frère et ma mère ne possèdent pas de permis de conduire.",
    verb: "possèdent",
    hint: "Le mot entre « ne » et « pas ».",
  },
  {
    sentence: "En juillet, Amine n'était pas chez lui.",
    verb: "était",
    hint: "Regarde entre « n' » et « pas ».",
  },
  {
    sentence: "Les élèves travaillent en silence.",
    verb: "travaillent",
    hint: "Que font les élèves ?",
  },
  {
    sentence: "Le perroquet répète toutes nos paroles.",
    verb: "répète",
    hint: "Que fait le perroquet ?",
  },
  {
    sentence: "Ma petite sœur a de nouveaux vêtements à sa taille.",
    verb: "a",
    hint: "Mets les lunettes : Ma petite sœur n'a pas...",
  },
  {
    sentence: "Avec ma mère, nous marchons au bord du lac.",
    verb: "marchons",
    hint: "Que faisons-nous ?",
  },
  {
    sentence: "Lola ne parlait pas anglais dans son ancienne école.",
    verb: "parlait",
    hint: "Le mot entre « ne » et « pas ».",
  },
  {
    sentence: "Nous partons à l'école à 7 heures 30.",
    verb: "partons",
    hint: "Que faisons-nous ?",
  },
  {
    sentence: "Le matin, je suis de mauvaise humeur.",
    verb: "suis",
    hint: "Mets les lunettes : je ne suis pas...",
  },
  {
    sentence: "Les joueurs arrivent sur le terrain tous ensemble.",
    verb: "arrivent",
    hint: "Que font les joueurs ?",
  },
];

const NEGATION_EXERCISES = [
  {
    affirmative: "Les vélos roulent sur les trottoirs.",
    verb: "roulent",
    options: [
      "Les vélos ne roulent pas sur les trottoirs.",
      "Les vélos roulent ne pas sur les trottoirs.",
      "Ne les vélos roulent pas sur les trottoirs.",
    ],
    correct: 0,
    hint: "Les lunettes magiques « ne ... pas » entourent toujours le verbe « roulent ».",
  },
  {
    affirmative: "Un piéton traverse la route sur les bandes blanches.",
    verb: "traverse",
    options: [
      "Un piéton ne traverse pas la route sur les bandes blanches.",
      "Un piéton traverse ne pas la route sur les bandes blanches.",
      "Un ne piéton traverse pas la route sur les bandes blanches.",
    ],
    correct: 0,
    hint: "Que fait le piéton ? Il « traverse ». On encadre « traverse » avec « ne ... pas ».",
  },
  {
    affirmative: "Les enfants courent au bord de la piscine.",
    verb: "courent",
    options: [
      "Les enfants courent ne pas au bord de la piscine.",
      "Les enfants ne courent pas au bord de la piscine.",
      "Les enfants n'courent pas au bord de la piscine.",
    ],
    correct: 1,
    hint: "Le verbe est « courent » : ne courent pas !",
  },
  {
    affirmative: "Le garçon plonge dans l'eau.",
    verb: "plonge",
    options: [
      "Le garçon ne plonge pas dans l'eau.",
      "Le garçon plonge ne pas dans l'eau.",
      "Le garçon n'plonge pas dans l'eau.",
    ],
    correct: 0,
    hint: "Le verbe est « plonge » : ne plonge pas !",
  },
  {
    affirmative: "Kali mange des feuilles.",
    verb: "mange",
    options: [
      "Kali mange ne pas des feuilles.",
      "Kali ne mange pas des feuilles.",
      "Kali n'mange pas des feuilles.",
    ],
    correct: 1,
    hint: "Le verbe « mange » commence par une consonne (m), on utilise « ne ... pas ».",
  },
  {
    affirmative: "Vous buvez du thé.",
    verb: "buvez",
    options: [
      "Vous buvez ne pas du thé.",
      "Ne vous buvez pas du thé.",
      "Vous ne buvez pas du thé.",
    ],
    correct: 2,
    hint: "Le verbe est « buvez ». On met « ne » devant et « pas » derrière !",
  },
  {
    affirmative: "Les sorcières existent dans les livres.",
    verb: "existent",
    options: [
      "Les sorcières ne existent pas dans les livres.",
      "Les sorcières n'existent pas dans les livres.",
      "Les sorcières existent ne pas dans les livres.",
    ],
    correct: 1,
    hint: "Attention ! « existent » commence par une voyelle (e), alors « ne » devient « n' » !",
  },
];

// --- EXERCICES MODULE 3 : MAJUSCULE, POINT & MOTS COLLÉS ---
const PHRASE_EXERCISES = [
  {
    type: "split",
    glued: "ilpédalevite",
    expected: "Il pédale vite.",
    hint: "Il y a 3 mots. N'oublie pas la majuscule au début et le point à la fin !",
  },
  {
    type: "split",
    glued: "lesélèvespeuventapporterdesjeuxàlarécréation",
    expected: "Les élèves peuvent apporter des jeux à la récréation.",
    hint: "Sépare bien les petits mots (les, des, à, la) des grands mots !",
  },
  {
    type: "count",
    sentence: "Les chats de Lola jouent avec un chouchou.",
    answer: 8,
    options: [7, 8, 9, 10],
    hint: "Compte : Les(1) chats(2) de(3) Lola(4) jouent(5) avec(6) un(7) chouchou(8).",
  },
  {
    type: "count",
    sentence: "Elle montre à son tour son souvenir de la mer.",
    answer: 10,
    options: [8, 9, 10, 11],
    hint: "Compte bien les petits mots : Elle(1) montre(2) à(3) son(4) tour(5) son(6) souvenir(7) de(8) la(9) mer(10) !",
  },
  {
    type: "fix",
    broken: "amine a perdu une dent dans la nuit il serre son doudou",
    expected: "Amine a perdu une dent dans la nuit. Il serre son doudou.",
    hint: "Il y a deux phrases ! Mets une majuscule à Amine, un point après nuit, une majuscule à Il et un point à la fin.",
  },
  {
    type: "fix",
    broken: "le hibou est perché dans l'arbre",
    expected: "Le hibou est perché dans l'arbre.",
    hint: "Mets la majuscule à « Le » et le point après « arbre ».",
  },
  {
    type: "fix",
    broken: "je porte mes belles bottes de pluie elles sont pleines de boue",
    expected:
      "Je porte mes belles bottes de pluie. Elles sont pleines de boue.",
    hint: "Deux phrases : majuscule à Je, point après pluie, majuscule à Elles, point après boue.",
  },
  {
    type: "fix",
    broken:
      "les enfants jouent au ballon dans l'herbe un joli petit lapin fait son apparition",
    expected:
      "Les enfants jouent au ballon dans l'herbe. Un joli petit lapin fait son apparition.",
    hint: "Deux phrases : majuscule à Les, point après herbe, majuscule à Un, point après apparition.",
  },
];

// --- EXERCICES MODULE 4 : GROUPE NOMINAL (GN) ---
const GN_COLOR_EXERCISES = [
  {
    words: [
      { text: "ta", role: "det" },
      { text: "tête", role: "nom" },
    ],
  },
  {
    words: [
      { text: "cette", role: "det" },
      { text: "belle", role: "adj" },
      { text: "fête", role: "nom" },
    ],
  },
  {
    words: [
      { text: "la", role: "det" },
      { text: "surprise", role: "nom" },
    ],
  },
  {
    words: [
      { text: "ses", role: "det" },
      { text: "jolies", role: "adj" },
      { text: "lunettes", role: "nom" },
    ],
  },
  {
    words: [
      { text: "mes", role: "det" },
      { text: "affaires", role: "nom" },
    ],
  },
  {
    words: [
      { text: "un", role: "det" },
      { text: "jouet", role: "nom" },
    ],
  },
  {
    words: [
      { text: "un", role: "det" },
      { text: "petit", role: "adj" },
      { text: "jouet", role: "nom" },
    ],
  },
  {
    words: [
      { text: "ses", role: "det" },
      { text: "jolies", role: "adj" },
      { text: "lunettes", role: "nom" },
      { text: "zébrées", role: "adj" },
    ],
  },
];

const GN_IDENTIFY_EXERCISES = [
  { text: "un repos mérité", isGN: true },
  { text: "violet", isGN: false },
  { text: "un monstre vert", isGN: true },
  { text: "un petit savon", isGN: true },
  { text: "cette", isGN: false },
  { text: "une grande télévision noire", isGN: true },
  { text: "je marche", isGN: false },
  { text: "mon gentil tonton", isGN: true },
  { text: "des papiers colorés", isGN: true },
  { text: "énervé", isGN: false },
  { text: "la grande école", isGN: true },
  { text: "une petite porte blanche", isGN: true },
  { text: "votre", isGN: false },
  { text: "les gagnants", isGN: true },
  { text: "les nombreuses questions", isGN: true },
];

// --- EXERCICES MODULE 5 : PRONOMS SUJETS ---
const PRONOMS_EXERCISES = [
  {
    subject: "Zoé",
    answer: "elle",
    hint: "Zoé est une fille toute seule (féminin singulier).",
  },
  {
    subject: "Des chevaux",
    answer: "ils",
    hint: "On dit « un cheval » (masculin) et il y en a plusieurs (pluriel).",
  },
  {
    subject: "Les filles du camp",
    answer: "elles",
    hint: "Ce sont des filles et elles sont plusieurs (féminin pluriel).",
  },
  {
    subject: "Le capitaine",
    answer: "il",
    hint: "Le capitaine est un homme tout seul (masculin singulier).",
  },
  {
    subject: "Le grand-père se concentre sur les panneaux.",
    subjectOnly: "Le grand-père",
    answer: "il",
    hint: "Le grand-père est seul et masculin.",
  },
  {
    subject: "Les voitures ralentissent à cause des travaux.",
    subjectOnly: "Les voitures",
    answer: "elles",
    hint: "On dit « une voiture » (féminin) et il y en a plusieurs.",
  },
  {
    subject: "L'astronaute sort dans l'espace.",
    subjectOnly: "L'astronaute",
    answer: "il",
    hint: "Il est tout seul ! Dans la phrase, on utilise « Il ».",
  },
  {
    subject: "Lola attend devant la maison.",
    subjectOnly: "Lola",
    answer: "elle",
    hint: "Lola est une fille toute seule.",
  },
  {
    subject: "Jérémy et Louise écrivent un journal de classe.",
    subjectOnly: "Jérémy et Louise",
    answer: "ils",
    hint: "Rappel : un garçon + une fille = toujours « Ils » !",
  },
  {
    subject: "Les chaussures sont couvertes de boue.",
    subjectOnly: "Les chaussures",
    answer: "elles",
    hint: "On dit « une chaussure » (féminin) et elles sont plusieurs.",
  },
];

// --- EXERCICES MODULE 6 : TYPES DE PHRASES & PONCTUATION ---
const TYPES_EXERCISES = [
  {
    sentence: "Lave-toi les mains",
    punct: "!",
    type: "imperative",
    hint: "On te donne un ordre !",
  },
  {
    sentence: "Où est passé mon chat",
    punct: "?",
    type: "interrogative",
    hint: "Le mot « Où » montre qu'on pose une question.",
  },
  {
    sentence: "Le chauffeur conduit le car",
    punct: ".",
    type: "declarative",
    hint: "Cette phrase raconte simplement ce qui se passe.",
  },
  {
    sentence: "Mettez-vous en rang",
    punct: "!",
    type: "imperative",
    hint: "La maîtresse donne un ordre.",
  },
  {
    sentence: "Sortez en récréation",
    punct: "!",
    type: "imperative",
    hint: "C'est un ordre !",
  },
  {
    sentence: "Range tes jouets",
    punct: ".",
    type: "imperative",
    hint: "On donne un ordre (elle peut finir par . ou !).",
  },
  {
    sentence: "Qui a ouvert la fenêtre",
    punct: "?",
    type: "interrogative",
    hint: "On pose une question avec « Qui ».",
  },
  {
    sentence: "Cette tarte au citron est délicieuse",
    punct: ".",
    type: "declarative",
    hint: "Elle raconte quelque chose.",
  },
  {
    sentence: "Le pompier éteint le feu",
    punct: ".",
    type: "declarative",
    hint: "C'est une phrase qui déclare un fait.",
  },
  {
    sentence: "Est-ce que ton frère est rentré",
    punct: "?",
    type: "interrogative",
    hint: "« Est-ce que » sert toujours à poser une question.",
  },
  {
    sentence: "Où vas-tu",
    punct: "?",
    type: "interrogative",
    hint: "On pose une question !",
  },
  {
    sentence: "Quel âge a ton petit frère",
    punct: "?",
    type: "interrogative",
    hint: "On pose une question !",
  },
  {
    sentence: "Je suis malade",
    punct: ".",
    type: "declarative",
    hint: "Elle raconte comment je me sens.",
  },
  {
    sentence: "As-tu déjà fait du ski",
    punct: "?",
    type: "interrogative",
    hint: "On pose une question !",
  },
  {
    sentence: "Mange tes épinards",
    punct: "!",
    type: "imperative",
    hint: "C'est un ordre !",
  },
  {
    sentence: "Quand partez-vous en vacances",
    punct: "?",
    type: "interrogative",
    hint: "Le mot « Quand » pose une question.",
  },
  {
    sentence: "Arrête d'ennuyer ta sœur",
    punct: "!",
    type: "imperative",
    hint: "C'est un ordre !",
  },
  {
    sentence: "Pierre va au cinéma",
    punct: ".",
    type: "declarative",
    hint: "Cette phrase raconte ce que fait Pierre.",
  },
  {
    sentence: "Sors d'ici immédiatement",
    punct: "!",
    type: "imperative",
    hint: "C'est un ordre très ferme !",
  },
  {
    sentence: "Quelle heure est-il",
    punct: "?",
    type: "interrogative",
    hint: "On demande un renseignement : il faut un point d'interrogation.",
  },
  {
    sentence: "Ma voisine joue dans sa chambre",
    punct: ".",
    type: "declarative",
    hint: "Cette phrase déclare un fait.",
  },
  {
    sentence: "C'est elle qui a sauté le plus loin",
    punct: ".",
    type: "declarative",
    hint: "C'est une phrase qui déclare un fait.",
  },
  {
    sentence: "N'oubliez pas de prendre votre maillot",
    punct: "!",
    type: "imperative",
    hint: "C'est un ordre / conseil !",
  },
  {
    sentence: "J'ai encore perdu",
    punct: "!",
    type: "declarative",
    hint: "Elle exprime une émotion (exclamative / déclarative).",
  },
];

// --- COMPOSANT D'EFFET FÉLICITATIONS ---
const CelebrationBanner = ({ show, message, playerName }) => {
  if (!show) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-bounce">
      <div className="bg-emerald-500 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 font-bold text-lg border-4 border-white">
        <Sparkles className="w-6 h-6 text-yellow-200" />
        <span>{message || `Bravo ${playerName} ! +1 étoile !`}</span>
        <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
      </div>
    </div>
  );
};

// --- LIGNES SEYÈS VIERGES (STYLE FEUILLE DE CLASSE) ---
const SeyesLines = ({ rows = 3 }) => (
  <div className="my-3 border border-blue-200 rounded bg-white overflow-hidden">
    {Array.from({ length: rows }).map((_, i) => (
      <div
        key={i}
        className="h-7 border-b border-blue-300 relative flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent 32%, #bfdbfe 33%, transparent 35%, transparent 65%, #bfdbfe 66%, transparent 68%)",
        }}
      >
        <div className="w-6 h-full border-r-2 border-rose-300 shrink-0" />
      </div>
    ))}
  </div>
);

// --- TIROIR / MODALE DE FICHE VIERGE DE LA MAÎTRESSE ---
function BlankSheetModal({ lesson, onClose }) {
  const [imgError, setImgError] = useState(false);

  if (!lesson) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border-4 border-indigo-100">
        {/* En-tête de la modale */}
        <div className="bg-indigo-600 text-white px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6" />
            <div>
              <h3 className="font-black text-lg leading-tight">
                Fiche de la maîtresse (vierge) : {lesson.title}
              </h3>
              <p className="text-xs text-indigo-100">
                Aucun travail écrit • Prête à imprimer ou à recopier
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/20 hover:bg-white/30 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corps de la fiche */}
        <div className="p-6 overflow-y-auto space-y-5 bg-slate-50">
          {/* Info image personnalisée */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <ImageIcon className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              Tu peux remplacer cette fiche vierge par ta propre image nettoyée
              en la plaçant dans{" "}
              <code className="bg-amber-100 px-1.5 py-0.5 rounded font-bold">
                {lesson.sheetFile}
              </code>
              .
            </p>
          </div>

          {!imgError ? (
            <img
              src={lesson.sheetUrl}
              alt={`Fiche vierge ${lesson.title}`}
              className="w-full rounded-2xl border-2 border-slate-200 shadow-sm bg-white"
              onError={() => setImgError(true)}
            />
          ) : (
            /* Représentation propre et VIERGE en style feuille de classe CE1 */
            <div className="bg-white rounded-2xl shadow-md border-2 border-slate-300 p-6 sm:p-8 space-y-5 text-slate-800 font-serif">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-indigo-200 pb-3 text-sm font-sans">
                <div>
                  Prénom :{" "}
                  <span className="inline-block w-36 border-b border-slate-400" />
                </div>
                <div>
                  Date :{" "}
                  <span className="inline-block w-32 border-b border-slate-400" />
                </div>
              </div>

              <div className="text-center">
                <span className="inline-block bg-indigo-50 border-2 border-indigo-200 px-4 py-1.5 rounded-xl font-sans font-black text-indigo-900 text-lg">
                  {lesson.title}
                </span>
              </div>

              {lesson.id === "temps" && (
                <div className="space-y-4 font-sans text-sm">
                  <div>
                    <p className="font-bold mb-2">
                      1. Colorie : au passé en{" "}
                      <span className="bg-yellow-200 px-1 rounded">jaune</span>,
                      au présent en{" "}
                      <span className="bg-sky-200 px-1 rounded">bleu</span>, au
                      futur en{" "}
                      <span className="bg-emerald-200 px-1 rounded">vert</span>.
                    </p>
                    <ul className="space-y-2 pl-2">
                      {TEMPS_EXERCISES.slice(0, 5).map((e, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full border-2 border-slate-400 inline-block shrink-0" />
                          <span>{e.sentence}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold mb-2">
                      2. Complète trois phrases au passé, au présent et au
                      futur.
                    </p>
                    <p className="text-xs font-bold text-slate-600">
                      Hier, / Aujourd'hui, / Demain,
                    </p>
                    <SeyesLines rows={3} />
                  </div>
                </div>
              )}

              {lesson.id === "verbe_negation" && (
                <div className="space-y-4 font-sans text-sm">
                  <div>
                    <p className="font-bold mb-2">
                      1. Entoure la négation et souligne le verbe dans chaque
                      phrase.
                    </p>
                    <ul className="space-y-2 pl-4 list-disc">
                      {FIND_VERB_EXERCISES.slice(0, 4).map((e, i) => (
                        <li key={i}>{e.sentence}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold mb-2">
                      2. Transforme ces phrases affirmatives en phrases
                      négatives.
                    </p>
                    {NEGATION_EXERCISES.slice(0, 2).map((e, i) => (
                      <div key={i} className="mb-3">
                        <p className="font-medium">• {e.affirmative}</p>
                        <SeyesLines rows={2} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {lesson.id === "phrase_maj" && (
                <div className="space-y-4 font-sans text-sm">
                  <div>
                    <p className="font-bold mb-2">
                      1. Sépare les mots collés puis recopie la phrase
                      (majuscule + point).
                    </p>
                    <p className="font-mono bg-slate-50 p-2 rounded border">
                      ilpédalevite
                    </p>
                    <SeyesLines rows={1} />
                    <p className="font-mono bg-slate-50 p-2 rounded border">
                      lesélèvespeuventapporterdesjeuxàlarécréation
                    </p>
                    <SeyesLines rows={2} />
                  </div>
                  <div>
                    <p className="font-bold mb-2">
                      2. Compte le nombre de mots dans chaque phrase.
                    </p>
                    <p>
                      • Les chats de Lola jouent avec un chouchou. → ____ mots
                    </p>
                    <p>
                      • Elle montre à son tour son souvenir de la mer. → ____
                      mots
                    </p>
                  </div>
                </div>
              )}

              {lesson.id === "gn" && (
                <div className="space-y-4 font-sans text-sm">
                  <p className="font-bold">
                    1. Colorie le déterminant en{" "}
                    <span className="text-orange-600">orange</span>, le nom en{" "}
                    <span className="text-blue-600">bleu</span>, et l'adjectif
                    en <span className="text-purple-600">violet</span>.
                  </p>
                  <div className="flex flex-wrap gap-3 text-base font-bold py-2">
                    {GN_COLOR_EXERCISES.map((g, i) => (
                      <span
                        key={i}
                        className="border-2 border-dashed border-slate-300 px-3 py-1.5 rounded-xl"
                      >
                        {g.words.map((w) => w.text).join(" ")}
                      </span>
                    ))}
                  </div>
                  <p className="font-bold pt-2">
                    2. Écris des groupes nominaux avec : vélo, camion, pomme,
                    porte.
                  </p>
                  <SeyesLines rows={2} />
                </div>
              )}

              {lesson.id === "pronoms" && (
                <div className="space-y-4 font-sans text-sm">
                  <p className="font-bold">
                    1. Remplace le sujet par un pronom : il, ils, elle ou elles.
                  </p>
                  <ul className="space-y-3">
                    {PRONOMS_EXERCISES.slice(0, 5).map((e, i) => (
                      <li key={i} className="flex flex-col gap-1">
                        <span>• {e.subject}</span>
                        <span className="text-slate-400">
                          → __________________________
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-bold pt-2">
                    2. Écris une phrase et remplace le sujet par un pronom.
                  </p>
                  <SeyesLines rows={2} />
                </div>
              )}

              {lesson.id === "types_phrases" && (
                <div className="space-y-4 font-sans text-sm">
                  <p className="font-bold">
                    1. Complète chaque phrase avec le point qui convient (. / ?
                    / !).
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {TYPES_EXERCISES.slice(0, 8).map((e, i) => (
                      <p key={i}>
                        • {e.sentence}{" "}
                        <span className="inline-block w-6 h-6 border border-slate-400 rounded align-middle ml-1" />
                      </p>
                    ))}
                  </div>
                  <p className="font-bold pt-2">
                    2. Recopie et ajoute la ponctuation.
                  </p>
                  <p>• Quelle heure est-il</p>
                  <SeyesLines rows={1} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- APPLICATION PRINCIPALE ---
export default function App() {
  const [playerName, setPlayerName] = useState(() => {
    try {
      return localStorage.getItem("ce1_player_name") || "";
    } catch (e) {
      return "";
    }
  });
  const [nameInput, setNameInput] = useState("");
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [activeTab, setActiveTab] = useState("lesson"); // 'lesson' | 'practice'
  const [sheetLesson, setSheetLesson] = useState(null);
  const [celebration, setCelebration] = useState({ show: false, message: "" });
  const [showQuizGame, setShowQuizGame] = useState(false);

  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem("ce1_grammaire_progress_v2");
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Erreur localStorage:", e);
    }
    return {
      temps: 0,
      verbe_negation: 0,
      phrase_maj: 0,
      gn: 0,
      pronoms: 0,
      types_phrases: 0,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "ce1_grammaire_progress_v2",
        JSON.stringify(progress),
      );
    } catch (e) {
      console.error("Erreur sauvegarde localStorage:", e);
    }
  }, [progress]);

  const handleSaveName = (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setPlayerName(trimmed);
    try {
      localStorage.setItem("ce1_player_name", trimmed);
    } catch (err) {
      console.error("Erreur sauvegarde prénom:", err);
    }
  };

  const handleChangeName = () => {
    setPlayerName("");
    setNameInput("");
    setActiveLessonId(null);
    setShowQuizGame(false);
    try {
      localStorage.removeItem("ce1_player_name");
    } catch (err) {
      console.error("Erreur suppression prénom:", err);
    }
  };

  const totalStars = Object.values(progress).reduce((a, b) => a + b, 0);

  const rewardStar = (lessonId, customMsg) => {
    setProgress((prev) => ({
      ...prev,
      [lessonId]: (prev[lessonId] || 0) + 1,
    }));
    setCelebration({
      show: true,
      message: customMsg || `Bravo ${playerName} ! +1 étoile ⭐`,
    });
    setTimeout(() => {
      setCelebration({ show: false, message: "" });
    }, 2200);
  };

  const resetProgress = () => {
    setProgress({
      temps: 0,
      verbe_negation: 0,
      phrase_maj: 0,
      gn: 0,
      pronoms: 0,
      types_phrases: 0,
    });
  };

  const openLesson = (id) => {
    setShowQuizGame(false);
    setActiveLessonId(id);
    setActiveTab("lesson");
  };

  const currentLesson = LESSONS.find((l) => l.id === activeLessonId);

  // Écran d'accueil pour demander le prénom
  if (!playerName) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-100 via-purple-100 to-amber-100 flex items-center justify-center p-4 font-sans">
        <form
          onSubmit={handleSaveName}
          className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 max-w-md w-full text-center space-y-6 border-4 border-white"
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg mx-auto">
            <Sparkles className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-indigo-900">
              Bienvenue ! 👋
            </h1>
            <p className="text-slate-600 font-medium text-base sm:text-lg">
              Quel est ton prénom pour commencer les exercices de grammaire CE1
              ?
            </p>
            <p className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-xl px-3 py-2">
              Cette application est basée sur les leçons données par la
              maîtresse.
            </p>
          </div>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Écris ton prénom..."
            className="w-full px-5 py-4 rounded-2xl border-2 border-indigo-200 focus:border-indigo-500 focus:outline-none text-xl font-bold text-center text-slate-800 shadow-inner"
            autoFocus
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black py-4 rounded-2xl shadow-lg text-xl transition transform hover:scale-[1.02] active:scale-95"
          >
            C'est parti ! 🚀
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-purple-50 to-amber-50 font-sans text-slate-800 pb-16">
      <CelebrationBanner
        show={celebration.show}
        message={celebration.message}
        playerName={playerName}
      />
      <BlankSheetModal
        lesson={sheetLesson}
        onClose={() => setSheetLesson(null)}
      />

      {/* EN-TÊTE */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-30 border-b-2 border-indigo-100">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {(activeLessonId || showQuizGame) && (
              <button
                onClick={() => {
                  setActiveLessonId(null);
                  setShowQuizGame(false);
                }}
                className="p-2.5 rounded-2xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition flex items-center gap-1 font-bold"
                aria-label="Retour à l'accueil"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Accueil</span>
              </button>
            )}
            <div className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold text-indigo-900 leading-tight">
                  L'Atelier de {playerName}
                </h1>
                <p className="text-xs font-semibold text-indigo-500">
                  Grammaire CE1 • Mes super leçons
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleChangeName}
              className="text-xs font-bold text-slate-600 hover:text-indigo-700 bg-slate-100 hover:bg-indigo-50 px-3 py-1.5 rounded-full transition"
            >
              Changer de prénom
            </button>
            <div className="bg-amber-100 border-2 border-amber-300 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
              <span className="font-extrabold text-amber-900 text-base sm:text-lg">
                {totalStars}
              </span>
              <span className="hidden sm:inline text-xs font-bold text-amber-700">
                étoiles
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main className="max-w-5xl mx-auto px-4 pt-6">
        {showQuizGame ? (
          <MiniQuizGame
            playerName={playerName}
            onClose={() => setShowQuizGame(false)}
            onBonusStar={() =>
              rewardStar(
                "temps",
                `Incroyable ${playerName} ! +1 étoile bonus !`,
              )
            }
          />
        ) : !activeLessonId ? (
          <div className="space-y-8">
            {/* Bannière de bienvenue */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-3 text-center sm:text-left">
                <span className="inline-block bg-indigo-100 text-indigo-700 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wide">
                  Programme CE1
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-800">
                  Bonjour {playerName} ! 👋
                </h2>
                <p className="text-slate-600 text-base sm:text-lg max-w-xl">
                  Choisis une leçon pour réviser avec tes codes couleur et
                  gagner un maximum d'étoiles !
                </p>
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3.5 py-2 rounded-xl">
                  <Info className="w-4 h-4 shrink-0" />
                  Cette application est basée sur les leçons données par la
                  maîtresse.
                </p>
              </div>
              <div className="bg-gradient-to-br from-amber-100 to-yellow-50 border-2 border-amber-200 rounded-3xl p-5 text-center min-w-[160px]">
                <Trophy className="w-10 h-10 text-amber-500 mx-auto mb-1" />
                <div className="text-3xl font-black text-amber-900">
                  {totalStars}
                </div>
                <div className="text-xs font-bold text-amber-700">
                  Étoiles gagnées
                </div>
              </div>
            </div>

            {/* Nouveau jeu : Le Défi Chrono CE1 */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-3xl p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 border-4 border-white">
              <div className="space-y-1 text-center sm:text-left">
                <span className="inline-block bg-white/20 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  Nouveau jeu 🎮
                </span>
                <h3 className="text-2xl font-black">
                  Le Défi des Champions CE1
                </h3>
                <p className="text-white/90 text-sm sm:text-base font-medium">
                  5 questions mélangées sur toutes les leçons pour gagner une
                  étoile bonus !
                </p>
              </div>
              <button
                onClick={() => setShowQuizGame(true)}
                className="px-6 py-3.5 rounded-2xl bg-yellow-300 hover:bg-yellow-400 text-indigo-950 font-black text-base shadow-md border-b-4 border-yellow-500 transition transform hover:scale-105 shrink-0 flex items-center gap-2"
              >
                <Gamepad2 className="w-5 h-5" /> Jouer maintenant !
              </button>
            </div>

            {/* Grille des 6 leçons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {LESSONS.map((lesson) => {
                const Icon = lesson.icon;
                const stars = progress[lesson.id] || 0;
                return (
                  <div
                    key={lesson.id}
                    className={`bg-white rounded-3xl p-5 shadow-md hover:shadow-xl transition-all duration-200 border-2 ${lesson.borderLight} flex flex-col justify-between h-full`}
                  >
                    <div>
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lesson.color} text-white flex items-center justify-center shadow-md`}
                        >
                          <Icon className="w-7 h-7" />
                        </div>
                        <div className="bg-amber-50 border border-amber-200 px-3 py-1 rounded-full flex items-center gap-1">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                          <span className="font-extrabold text-sm text-amber-900">
                            {stars}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl font-extrabold text-slate-800 mb-1">
                        {lesson.title}
                      </h3>
                      <p className="text-slate-500 font-medium text-sm mb-3">
                        {lesson.subtitle}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg ${lesson.bgLight} ${lesson.textDark}`}
                        >
                          {lesson.badge}
                        </span>
                        <button
                          onClick={() => setSheetLesson(lesson)}
                          className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1"
                        >
                          <FileText className="w-3.5 h-3.5" /> Fiche vierge
                        </button>
                      </div>
                      <button
                        onClick={() => openLesson(lesson.id)}
                        className="w-full py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold text-sm flex items-center justify-center gap-1 transition"
                      >
                        Ouvrir la leçon <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {totalStars > 0 && (
              <div className="text-center pt-4">
                <button
                  onClick={resetProgress}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-rose-500 transition px-3 py-1.5 rounded-full"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Réinitialiser les étoiles
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* En-tête de la leçon */}
            <div
              className={`rounded-3xl p-6 text-white bg-gradient-to-r ${currentLesson.color} shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <currentLesson.icon className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black">
                    {currentLesson.title}
                  </h2>
                  <p className="text-white/90 font-medium">
                    {currentLesson.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
                <button
                  onClick={() => setSheetLesson(currentLesson)}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center gap-2 font-bold text-sm transition"
                >
                  <FileText className="w-4 h-4" />
                  Fiche vierge
                </button>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-200" />
                  <span className="font-extrabold">
                    {progress[currentLesson.id] || 0} étoiles
                  </span>
                </div>
              </div>
            </div>

            {/* Onglets */}
            <div className="flex gap-3 bg-white p-2 rounded-2xl shadow-sm border-2 border-slate-100 max-w-md mx-auto">
              <button
                onClick={() => setActiveTab("lesson")}
                className={`flex-1 py-3 px-4 rounded-xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition ${
                  activeTab === "lesson"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <BookOpen className="w-5 h-5" />
                J'apprends ma leçon
              </button>
              <button
                onClick={() => setActiveTab("practice")}
                className={`flex-1 py-3 px-4 rounded-xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition ${
                  activeTab === "practice"
                    ? "bg-emerald-500 text-white shadow-md"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Gamepad2 className="w-5 h-5" />
                Je m'entraîne
              </button>
            </div>

            {/* Contenu */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-slate-100">
              {activeLessonId === "temps" &&
                (activeTab === "lesson" ? (
                  <LessonTemps onStart={() => setActiveTab("practice")} />
                ) : (
                  <PracticeTemps onStar={(m) => rewardStar("temps", m)} />
                ))}

              {activeLessonId === "verbe_negation" &&
                (activeTab === "lesson" ? (
                  <LessonVerbe onStart={() => setActiveTab("practice")} />
                ) : (
                  <PracticeVerbe
                    onStar={(m) => rewardStar("verbe_negation", m)}
                  />
                ))}

              {activeLessonId === "phrase_maj" &&
                (activeTab === "lesson" ? (
                  <LessonPhrase onStart={() => setActiveTab("practice")} />
                ) : (
                  <PracticePhrase onStar={(m) => rewardStar("phrase_maj", m)} />
                ))}

              {activeLessonId === "gn" &&
                (activeTab === "lesson" ? (
                  <LessonGN onStart={() => setActiveTab("practice")} />
                ) : (
                  <PracticeGN onStar={(m) => rewardStar("gn", m)} />
                ))}

              {activeLessonId === "pronoms" &&
                (activeTab === "lesson" ? (
                  <LessonPronoms onStart={() => setActiveTab("practice")} />
                ) : (
                  <PracticePronoms onStar={(m) => rewardStar("pronoms", m)} />
                ))}

              {activeLessonId === "types_phrases" &&
                (activeTab === "lesson" ? (
                  <LessonTypes onStart={() => setActiveTab("practice")} />
                ) : (
                  <PracticeTypes
                    onStar={(m) => rewardStar("types_phrases", m)}
                  />
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ============================================================================
// MODULE 1 : PASSÉ, PRÉSENT, FUTUR
// ============================================================================

function LessonTemps({ onStart }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-5">
          <div className="text-lg font-black text-yellow-800 mb-2">
            🟡 LE PASSÉ
          </div>
          <p className="text-sm font-semibold text-yellow-900 mb-3">
            C'est déjà fini !
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["Hier", "Avant", "La dernière fois", "La semaine dernière"].map(
              (w) => (
                <span
                  key={w}
                  className="bg-yellow-200 text-yellow-900 text-xs font-bold px-2.5 py-1 rounded-lg"
                >
                  {w}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-5">
          <div className="text-lg font-black text-sky-800 mb-2">
            🔵 LE PRÉSENT
          </div>
          <p className="text-sm font-semibold text-sky-900 mb-3">
            C'est maintenant !
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["Aujourd'hui", "Maintenant", "En ce moment"].map((w) => (
              <span
                key={w}
                className="bg-sky-200 text-sky-900 text-xs font-bold px-2.5 py-1 rounded-lg"
              >
                {w}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5">
          <div className="text-lg font-black text-emerald-800 mb-2">
            🟢 LE FUTUR
          </div>
          <p className="text-sm font-semibold text-emerald-900 mb-3">
            C'est plus tard !
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["Demain", "Après", "Ensuite", "Cet hiver"].map((w) => (
              <span
                key={w}
                className="bg-emerald-200 text-emerald-900 text-xs font-bold px-2.5 py-1 rounded-lg"
              >
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Encadré pédagogique détaillé pour "Cet hiver" */}
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 space-y-2">
        <div className="flex items-center gap-2 font-black text-emerald-900 text-base sm:text-lg">
          <Lightbulb className="w-6 h-6 text-emerald-600 shrink-0" />
          Pourquoi « Cet hiver, nous glisserons avec nos patins. » est au FUTUR
          ?
        </div>
        <ul className="list-disc pl-6 space-y-1 text-sm sm:text-base text-emerald-950 font-medium">
          <li>
            L'expression de temps <strong>« Cet hiver »</strong> parle d'un
            moment qui n'est <strong>pas encore arrivé</strong> (c'est plus
            tard).
          </li>
          <li>
            Le verbe <strong>« glisserons »</strong> est conjugué au futur : on
            entend le radical <strong>glisser-</strong> suivi de la terminaison{" "}
            <strong>-ons</strong> (comme <em>nous jouerons</em>,{" "}
            <em>nous mangerons</em>).
          </li>
        </ul>
      </div>

      <button
        onClick={onStart}
        className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-2xl shadow-md text-lg flex items-center justify-center gap-2 mx-auto transition"
      >
        <Gamepad2 className="w-6 h-6" /> C'est parti pour s'entraîner !
      </button>
    </div>
  );
}

function PracticeTemps({ onStar }) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const current = TEMPS_EXERCISES[idx];

  const handleChoice = (choice) => {
    if (choice === current.answer) {
      const msg = current.isCetHiver
        ? "Bravo ! « Cet hiver » = moment à venir, et « glisserons » = verbe glisser au futur (-ons) !"
        : "Super ! Tu as trouvé la bonne couleur !";
      setFeedback({ ok: true, msg });
      onStar();
    } else {
      setFeedback({ ok: false, msg: current.hint });
    }
  };

  const next = () => {
    setFeedback(null);
    setIdx((prev) => (prev + 1) % TEMPS_EXERCISES.length);
  };

  return (
    <div className="space-y-6 text-center max-w-2xl mx-auto">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
        Phrase {idx + 1} sur {TEMPS_EXERCISES.length}
      </div>

      <div className="bg-slate-50 border-2 border-slate-200 rounded-3xl p-6 sm:p-8">
        <p className="text-xl sm:text-2xl font-extrabold text-slate-800 leading-relaxed">
          « {current.sentence} »
        </p>
      </div>

      <p className="font-bold text-slate-600">
        Clique sur la bonne couleur pour classer cette phrase :
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => handleChoice("passe")}
          className="py-4 px-5 rounded-2xl bg-yellow-300 hover:bg-yellow-400 text-yellow-950 font-black text-lg border-b-4 border-yellow-500 active:translate-y-0.5 transition"
        >
          🟡 PASSÉ
        </button>
        <button
          onClick={() => handleChoice("present")}
          className="py-4 px-5 rounded-2xl bg-sky-300 hover:bg-sky-400 text-sky-950 font-black text-lg border-b-4 border-sky-500 active:translate-y-0.5 transition"
        >
          🔵 PRÉSENT
        </button>
        <button
          onClick={() => handleChoice("futur")}
          className="py-4 px-5 rounded-2xl bg-emerald-300 hover:bg-emerald-400 text-emerald-950 font-black text-lg border-b-4 border-emerald-500 active:translate-y-0.5 transition"
        >
          🟢 FUTUR
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-2xl p-4 flex items-center justify-between gap-3 text-left ${
            feedback.ok
              ? "bg-emerald-50 border-2 border-emerald-300 text-emerald-900"
              : "bg-rose-50 border-2 border-rose-300 text-rose-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.ok ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            )}
            <p className="font-bold text-sm sm:text-base">{feedback.msg}</p>
          </div>
          {feedback.ok && (
            <button
              onClick={next}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm shrink-0 hover:bg-emerald-700"
            >
              Suivant →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 2 : LE VERBE & LA PHRASE NÉGATIVE
// ============================================================================

function LessonVerbe({ onStart }) {
  return (
    <div className="space-y-6">
      <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-6 text-center space-y-3">
        <div className="text-xl font-black text-rose-800 flex items-center justify-center gap-2">
          <Glasses className="w-7 h-7" /> Les lunettes magiques de la négation !
        </div>
        <p className="text-slate-700 font-medium">
          Pour trouver le <strong>verbe</strong>, on met la phrase à la forme
          négative avec <strong>« ne ... pas »</strong> (ou{" "}
          <strong>« n' ... pas »</strong>).
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-lg sm:text-2xl font-extrabold pt-2">
          <span>Vous</span>
          <span className="bg-amber-300 text-amber-950 px-3 py-1 rounded-full border-2 border-amber-500">
            ne
          </span>
          <span className="underline decoration-rose-500 decoration-4 text-rose-700 px-2">
            parlez
          </span>
          <span className="bg-amber-300 text-amber-950 px-3 py-1 rounded-full border-2 border-amber-500">
            pas
          </span>
          <span>dans le rang.</span>
        </div>
        <p className="text-xs sm:text-sm font-bold text-rose-700">
          Le mot coincé entre « ne » et « pas » est le VERBE !
        </p>
      </div>

      <button
        onClick={onStart}
        className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-2xl shadow-md text-lg flex items-center justify-center gap-2 mx-auto transition"
      >
        <Gamepad2 className="w-6 h-6" /> Je m'entraîne avec les lunettes !
      </button>
    </div>
  );
}

function PracticeVerbe({ onStar }) {
  const [mode, setMode] = useState("negation"); // 'negation' | 'find'
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const list = mode === "negation" ? NEGATION_EXERCISES : FIND_VERB_EXERCISES;
  const current = list[idx % list.length];

  const handleSelectNeg = (i) => {
    if (i === current.correct) {
      setFeedback({
        ok: true,
        msg: `Bravo ! Le verbe « ${current.verb} » est bien entre les lunettes !`,
      });
      onStar();
    } else {
      setFeedback({ ok: false, msg: current.hint });
    }
  };

  const handleWordClick = (word) => {
    const clean = word.replace(/[.,!?;:'"]/g, "").toLowerCase();
    if (clean === current.verb.toLowerCase()) {
      setFeedback({
        ok: true,
        msg: `Exact ! « ${current.verb} » est bien le verbe !`,
      });
      onStar();
    } else {
      setFeedback({ ok: false, msg: current.hint });
    }
  };

  const next = () => {
    setFeedback(null);
    setIdx((prev) => (prev + 1) % list.length);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto text-center">
      <div className="flex justify-center gap-2">
        <button
          onClick={() => {
            setMode("negation");
            setIdx(0);
            setFeedback(null);
          }}
          className={`px-4 py-2 rounded-xl font-bold text-sm ${mode === "negation" ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-600"}`}
        >
          Forme négative
        </button>
        <button
          onClick={() => {
            setMode("find");
            setIdx(0);
            setFeedback(null);
          }}
          className={`px-4 py-2 rounded-xl font-bold text-sm ${mode === "find" ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-600"}`}
        >
          Trouver le verbe
        </button>
      </div>

      {mode === "negation" ? (
        <>
          <div className="bg-slate-50 border-2 border-slate-200 rounded-3xl p-6">
            <p className="text-xs font-bold text-rose-500 uppercase mb-2">
              Transforme en phrase négative :
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-800">
              « {current.affirmative} »
            </p>
          </div>
          <div className="space-y-3">
            {current.options.map((opt, i) => (
              <button
                key={opt}
                onClick={() => handleSelectNeg(i)}
                className="w-full p-4 rounded-2xl bg-white hover:bg-rose-50 border-2 border-slate-200 hover:border-rose-400 text-left font-bold text-base sm:text-lg text-slate-800 transition shadow-sm"
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="font-bold text-slate-600">
            Clique sur le VERBE dans la phrase :
          </p>
          <div className="bg-slate-50 border-2 border-slate-200 rounded-3xl p-6 flex flex-wrap justify-center gap-2">
            {current.sentence.split(" ").map((w, i) => (
              <button
                key={`${idx}-${i}`}
                onClick={() => handleWordClick(w)}
                className="px-3 py-2 rounded-xl bg-white hover:bg-rose-100 border-2 border-slate-200 hover:border-rose-400 font-bold text-lg text-slate-800 transition"
              >
                {w}
              </button>
            ))}
          </div>
        </>
      )}

      {feedback && (
        <div
          className={`rounded-2xl p-4 flex items-center justify-between gap-3 text-left ${
            feedback.ok
              ? "bg-emerald-50 border-2 border-emerald-300 text-emerald-900"
              : "bg-rose-50 border-2 border-rose-300 text-rose-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.ok ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            )}
            <p className="font-bold text-sm sm:text-base">{feedback.msg}</p>
          </div>
          {feedback.ok && (
            <button
              onClick={next}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm shrink-0 hover:bg-emerald-700"
            >
              Suivant →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 3 : MAJUSCULE, POINT & MOTS COLLÉS
// ============================================================================

function LessonPhrase({ onStart }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-5 space-y-2">
          <div className="text-lg font-black text-sky-900">
            1. La majuscule et le point
          </div>
          <p className="text-sm font-medium text-sky-950">
            Une phrase commence toujours par une{" "}
            <strong className="text-rose-600">majuscule</strong> et se termine
            par un <strong className="text-rose-600">point</strong> (., ? ou !).
          </p>
          <p className="bg-white rounded-xl p-3 font-bold text-slate-800 border border-sky-200">
            <span className="text-rose-600 text-xl font-black">L</span>e hibou
            est perché dans l'arbre
            <span className="text-rose-600 text-xl font-black">.</span>
          </p>
        </div>

        <div className="bg-blue-50 border-2 border-blue-300 rounded-2xl p-5 space-y-2">
          <div className="text-lg font-black text-blue-900">
            2. Séparer et compter les mots
          </div>
          <p className="text-sm font-medium text-blue-950">
            Entre chaque mot, il faut laisser un <strong>espace</strong>. Chaque
            petit mot (le, la, un, de, à, et...) compte aussi !
          </p>
          <p className="bg-white rounded-xl p-3 font-bold text-slate-800 border border-blue-200">
            ilpédalevite →{" "}
            <span className="text-emerald-700">Il pédale vite.</span> (3 mots)
          </p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-2xl shadow-md text-lg flex items-center justify-center gap-2 mx-auto transition"
      >
        <Gamepad2 className="w-6 h-6" /> Je m'entraîne avec les phrases !
      </button>
    </div>
  );
}

function PracticePhrase({ onStar }) {
  const [idx, setIdx] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const [feedback, setFeedback] = useState(null);
  const current = PHRASE_EXERCISES[idx % PHRASE_EXERCISES.length];

  const normalize = (str) => str.trim().replace(/\s+/g, " ");

  const handleCheckText = (e) => {
    e.preventDefault();
    if (normalize(inputVal) === normalize(current.expected)) {
      setFeedback({
        ok: true,
        msg: "Parfait ! Majuscule, espaces et point sont parfaits !",
      });
      onStar();
    } else {
      setFeedback({ ok: false, msg: current.hint });
    }
  };

  const handleCountChoice = (num) => {
    if (num === current.answer) {
      setFeedback({
        ok: true,
        msg: `Bravo ! Il y a bien ${current.answer} mots dans cette phrase !`,
      });
      onStar();
    } else {
      setFeedback({ ok: false, msg: current.hint });
    }
  };

  const next = () => {
    setFeedback(null);
    setInputVal("");
    setIdx((prev) => (prev + 1) % PHRASE_EXERCISES.length);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto text-center">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
        Exercice {idx + 1} sur {PHRASE_EXERCISES.length}
      </div>

      {current.type === "count" ? (
        <>
          <p className="font-bold text-slate-600">
            Combien y a-t-il de mots dans cette phrase ?
          </p>
          <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-6">
            <p className="text-xl sm:text-2xl font-extrabold text-slate-800">
              « {current.sentence} »
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {current.options.map((n) => (
              <button
                key={n}
                onClick={() => handleCountChoice(n)}
                className="py-4 rounded-2xl bg-white hover:bg-sky-100 border-2 border-slate-200 hover:border-sky-400 font-black text-2xl text-slate-800 shadow-sm transition"
              >
                {n}
              </button>
            ))}
          </div>
        </>
      ) : (
        <form onSubmit={handleCheckText} className="space-y-4">
          <p className="font-bold text-slate-600">
            {current.type === "split"
              ? "Sépare les mots collés et ajoute la majuscule et le point :"
              : "Recopie en ajoutant les majuscules et les points :"}
          </p>
          <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-5">
            <p className="text-lg sm:text-xl font-black text-sky-950 break-words">
              {current.type === "split" ? current.glued : current.broken}
            </p>
          </div>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Écris la phrase corrigée ici..."
            className="w-full px-4 py-3.5 rounded-2xl border-2 border-sky-200 focus:border-sky-500 focus:outline-none text-base sm:text-lg font-bold text-slate-800 text-center"
          />
          <button
            type="submit"
            className="px-8 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-black text-base shadow-md transition"
          >
            Vérifier ma phrase
          </button>
        </form>
      )}

      {feedback && (
        <div
          className={`rounded-2xl p-4 flex items-center justify-between gap-3 text-left ${
            feedback.ok
              ? "bg-emerald-50 border-2 border-emerald-300 text-emerald-900"
              : "bg-rose-50 border-2 border-rose-300 text-rose-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.ok ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            )}
            <p className="font-bold text-sm sm:text-base">{feedback.msg}</p>
          </div>
          {feedback.ok && (
            <button
              onClick={next}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm shrink-0 hover:bg-emerald-700"
            >
              Suivant →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 4 : LE GROUPE NOMINAL (GN)
// ============================================================================

function LessonGN({ onStart }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-orange-50 border-2 border-orange-300 rounded-2xl p-5">
          <div className="text-lg font-black text-orange-800 mb-2">
            🟠 Déterminant
          </div>
          <p className="text-sm font-medium text-orange-950">
            Le petit mot placé devant le nom :{" "}
            <strong>un, une, des, le, la, les, mon, ta, ses, cette...</strong>
          </p>
        </div>

        <div className="bg-blue-50 border-2 border-blue-300 rounded-2xl p-5">
          <div className="text-lg font-black text-blue-800 mb-2">🔵 Nom</div>
          <p className="text-sm font-medium text-blue-950">
            Le chef du groupe ! C'est une personne, un animal ou une chose :{" "}
            <strong>tête, fête, lunettes, jouet...</strong>
          </p>
        </div>

        <div className="bg-purple-50 border-2 border-purple-300 rounded-2xl p-5">
          <div className="text-lg font-black text-purple-800 mb-2">
            🟣 Adjectif
          </div>
          <p className="text-sm font-medium text-purple-950">
            Il dit comment est le nom :{" "}
            <strong>belle, jolies, petit, zébrées...</strong>
          </p>
        </div>
      </div>

      <div className="bg-violet-50 border-2 border-violet-200 rounded-2xl p-5 text-center">
        <p className="text-sm font-bold text-violet-700 mb-2">
          Exemple avec les couleurs de la maîtresse :
        </p>
        <div className="flex flex-wrap justify-center gap-2 text-xl font-black">
          <span className="bg-orange-200 text-orange-950 px-3 py-1 rounded-xl">
            ses
          </span>
          <span className="bg-purple-200 text-purple-950 px-3 py-1 rounded-xl">
            jolies
          </span>
          <span className="bg-blue-200 text-blue-950 px-3 py-1 rounded-xl">
            lunettes
          </span>
          <span className="bg-purple-200 text-purple-950 px-3 py-1 rounded-xl">
            zébrées
          </span>
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-2xl shadow-md text-lg flex items-center justify-center gap-2 mx-auto transition"
      >
        <Gamepad2 className="w-6 h-6" /> Sortir mes 3 crayons de couleur !
      </button>
    </div>
  );
}

function PracticeGN({ onStar }) {
  const [mode, setMode] = useState("color"); // 'color' | 'identify'
  const [idx, setIdx] = useState(0);
  const [brush, setBrush] = useState("det"); // 'det' | 'nom' | 'adj'
  const [colors, setColors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const colorList = GN_COLOR_EXERCISES[idx % GN_COLOR_EXERCISES.length];
  const idItem = GN_IDENTIFY_EXERCISES[idx % GN_IDENTIFY_EXERCISES.length];

  const handlePaint = (wordIndex) => {
    setColors((prev) => ({ ...prev, [wordIndex]: brush }));
    setFeedback(null);
  };

  const checkColors = () => {
    const allRight = colorList.words.every((w, i) => colors[i] === w.role);
    if (allRight) {
      setFeedback({
        ok: true,
        msg: "Bravo ! Tous les mots ont la bonne couleur !",
      });
      onStar();
    } else {
      setFeedback({
        ok: false,
        msg: "Regarde bien : Orange = déterminant, Bleu = nom (objet/personne), Violet = adjectif (comment il est).",
      });
    }
  };

  const handleIdentify = (choice) => {
    if (choice === idItem.isGN) {
      setFeedback({
        ok: true,
        msg: idItem.isGN
          ? "Oui ! C'est bien un groupe nominal !"
          : "Exact ! Ce n'est pas un groupe nominal !",
      });
      onStar();
    } else {
      setFeedback({
        ok: false,
        msg: idItem.isGN
          ? "Il y a un déterminant et un nom : c'est bien un GN !"
          : "Un mot tout seul ou un verbe conjugué n'est pas un groupe nominal.",
      });
    }
  };

  const next = () => {
    setFeedback(null);
    setColors({});
    setIdx((prev) => prev + 1);
  };

  const roleStyle = (r) => {
    if (r === "det") return "bg-orange-200 border-orange-500 text-orange-950";
    if (r === "nom") return "bg-blue-200 border-blue-500 text-blue-950";
    if (r === "adj") return "bg-purple-200 border-purple-500 text-purple-950";
    return "bg-white border-slate-300 text-slate-800";
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto text-center">
      <div className="flex justify-center gap-2">
        <button
          onClick={() => {
            setMode("color");
            setIdx(0);
            setColors({});
            setFeedback(null);
          }}
          className={`px-4 py-2 rounded-xl font-bold text-sm ${mode === "color" ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600"}`}
        >
          Colorier le GN
        </button>
        <button
          onClick={() => {
            setMode("identify");
            setIdx(0);
            setFeedback(null);
          }}
          className={`px-4 py-2 rounded-xl font-bold text-sm ${mode === "identify" ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600"}`}
        >
          GN ou pas GN ?
        </button>
      </div>

      {mode === "color" ? (
        <>
          <p className="font-bold text-slate-600">
            1. Choisis un crayon, puis clique sur les mots :
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setBrush("det")}
              className={`px-4 py-2 rounded-xl font-bold border-2 transition ${brush === "det" ? "bg-orange-400 text-white border-orange-600 scale-105" : "bg-orange-50 text-orange-800 border-orange-200"}`}
            >
              🟠 Déterminant
            </button>
            <button
              onClick={() => setBrush("nom")}
              className={`px-4 py-2 rounded-xl font-bold border-2 transition ${brush === "nom" ? "bg-blue-500 text-white border-blue-700 scale-105" : "bg-blue-50 text-blue-800 border-blue-200"}`}
            >
              🔵 Nom
            </button>
            <button
              onClick={() => setBrush("adj")}
              className={`px-4 py-2 rounded-xl font-bold border-2 transition ${brush === "adj" ? "bg-purple-500 text-white border-purple-700 scale-105" : "bg-purple-50 text-purple-800 border-purple-200"}`}
            >
              🟣 Adjectif
            </button>
          </div>

          <div className="bg-slate-50 border-2 border-slate-200 rounded-3xl p-6 flex flex-wrap justify-center gap-3">
            {colorList.words.map((w, i) => (
              <button
                key={`${idx}-${i}`}
                onClick={() => handlePaint(i)}
                className={`px-5 py-3 rounded-2xl border-2 font-black text-xl transition shadow-sm ${roleStyle(colors[i])}`}
              >
                {w.text}
              </button>
            ))}
          </div>

          <button
            onClick={checkColors}
            className="px-8 py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-black text-base shadow-md transition"
          >
            Vérifier mes couleurs
          </button>
        </>
      ) : (
        <>
          <p className="font-bold text-slate-600">
            Est-ce un groupe nominal (GN) ?
          </p>
          <div className="bg-violet-50 border-2 border-violet-200 rounded-3xl p-6">
            <p className="text-2xl sm:text-3xl font-black text-violet-950">
              « {idItem.text} »
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleIdentify(true)}
              className="py-4 rounded-2xl bg-emerald-200 hover:bg-emerald-300 text-emerald-950 font-black text-lg border-b-4 border-emerald-400 transition"
            >
              ✅ Oui, c'est un GN
            </button>
            <button
              onClick={() => handleIdentify(false)}
              className="py-4 rounded-2xl bg-rose-200 hover:bg-rose-300 text-rose-950 font-black text-lg border-b-4 border-rose-400 transition"
            >
              ❌ Non, pas un GN
            </button>
          </div>
        </>
      )}

      {feedback && (
        <div
          className={`rounded-2xl p-4 flex items-center justify-between gap-3 text-left ${
            feedback.ok
              ? "bg-emerald-50 border-2 border-emerald-300 text-emerald-900"
              : "bg-rose-50 border-2 border-rose-300 text-rose-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.ok ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            )}
            <p className="font-bold text-sm sm:text-base">{feedback.msg}</p>
          </div>
          {feedback.ok && (
            <button
              onClick={next}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm shrink-0 hover:bg-emerald-700"
            >
              Suivant →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 5 : LES PRONOMS SUJETS (IL, ILS, ELLE, ELLES)
// ============================================================================

function LessonPronoms({ onStart }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-4">
          <div className="text-2xl font-black text-sky-800">il</div>
          <p className="text-xs font-bold text-sky-900 mt-1">
            1 garçon / masculin seul
          </p>
        </div>
        <div className="bg-blue-50 border-2 border-blue-300 rounded-2xl p-4">
          <div className="text-2xl font-black text-blue-800">ils</div>
          <p className="text-xs font-bold text-blue-900 mt-1">
            Plusieurs (ou garçon + fille)
          </p>
        </div>
        <div className="bg-pink-50 border-2 border-pink-300 rounded-2xl p-4">
          <div className="text-2xl font-black text-pink-800">elle</div>
          <p className="text-xs font-bold text-pink-900 mt-1">
            1 fille / féminin seule
          </p>
        </div>
        <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-4">
          <div className="text-2xl font-black text-rose-800">elles</div>
          <p className="text-xs font-bold text-rose-900 mt-1">
            Plusieurs filles / féminin
          </p>
        </div>
      </div>

      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 text-sm sm:text-base font-bold text-emerald-950 text-center">
        💡 Astuce magique : <strong>Jérémy et Louise</strong> = un garçon + une
        fille = toujours <strong>ils</strong> !
      </div>

      <button
        onClick={onStart}
        className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-2xl shadow-md text-lg flex items-center justify-center gap-2 mx-auto transition"
      >
        <Gamepad2 className="w-6 h-6" /> Remplacer les sujets !
      </button>
    </div>
  );
}

function PracticePronoms({ onStar }) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const current = PRONOMS_EXERCISES[idx % PRONOMS_EXERCISES.length];

  const handleChoice = (p) => {
    if (p === current.answer) {
      setFeedback({
        ok: true,
        msg: `Bravo ! On remplace par « ${current.answer} » !`,
      });
      onStar();
    } else {
      setFeedback({ ok: false, msg: current.hint });
    }
  };

  const next = () => {
    setFeedback(null);
    setIdx((prev) => (prev + 1) % PRONOMS_EXERCISES.length);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto text-center">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
        Exercice {idx + 1} sur {PRONOMS_EXERCISES.length}
      </div>

      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-6 sm:p-8 space-y-2">
        <p className="text-xs font-bold text-emerald-700 uppercase">
          Par quel pronom remplacer le sujet ?
        </p>
        <p className="text-2xl sm:text-3xl font-black text-emerald-950">
          {current.subjectOnly ? (
            <>
              <span className="underline decoration-emerald-500 decoration-4">
                {current.subjectOnly}
              </span>
              {current.subject.slice(current.subjectOnly.length)}
            </>
          ) : (
            current.subject
          )}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {["il", "ils", "elle", "elles"].map((p) => (
          <button
            key={p}
            onClick={() => handleChoice(p)}
            className="py-4 rounded-2xl bg-white hover:bg-emerald-100 border-2 border-slate-200 hover:border-emerald-500 font-black text-2xl text-slate-800 shadow-sm transition"
          >
            {p}
          </button>
        ))}
      </div>

      {feedback && (
        <div
          className={`rounded-2xl p-4 flex items-center justify-between gap-3 text-left ${
            feedback.ok
              ? "bg-emerald-50 border-2 border-emerald-300 text-emerald-900"
              : "bg-rose-50 border-2 border-rose-300 text-rose-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.ok ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            )}
            <p className="font-bold text-sm sm:text-base">{feedback.msg}</p>
          </div>
          {feedback.ok && (
            <button
              onClick={next}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm shrink-0 hover:bg-emerald-700"
            >
              Suivant →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 6 : LES TYPES DE PHRASES & LA PONCTUATION
// ============================================================================

function LessonTypes({ onStart }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-5">
          <div className="text-lg font-black text-sky-800 mb-2">
            🔵 Déclarative (.)
          </div>
          <p className="text-sm font-semibold text-sky-900 mb-2">
            Elle raconte quelque chose.
          </p>
          <p className="text-xs italic text-sky-800 bg-sky-100 p-2 rounded-lg">
            « Le chauffeur conduit le car. »
          </p>
        </div>

        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5">
          <div className="text-lg font-black text-emerald-800 mb-2">
            🟢 Interrogative (?)
          </div>
          <p className="text-sm font-semibold text-emerald-900 mb-2">
            Elle pose une question.
          </p>
          <p className="text-xs italic text-emerald-800 bg-emerald-100 p-2 rounded-lg">
            « Où est passé mon chat ? »
          </p>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-5">
          <div className="text-lg font-black text-yellow-800 mb-2">
            🟡 Impérative (. ou !)
          </div>
          <p className="text-sm font-semibold text-yellow-900 mb-2">
            Elle donne un ordre ou un conseil.
          </p>
          <p className="text-xs italic text-yellow-800 bg-yellow-100 p-2 rounded-lg">
            « Mettez-vous en rang ! »
          </p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-2xl shadow-md text-lg flex items-center justify-center gap-2 mx-auto transition"
      >
        <Gamepad2 className="w-6 h-6" /> Trouver le bon point !
      </button>
    </div>
  );
}

function PracticeTypes({ onStar }) {
  const [mode, setMode] = useState("punct"); // 'punct' | 'type'
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const current = TYPES_EXERCISES[idx % TYPES_EXERCISES.length];

  const handlePunct = (p) => {
    if (p === current.punct) {
      setFeedback({
        ok: true,
        msg: `Bravo ! La bonne ponctuation est bien « ${p} » !`,
      });
      onStar();
    } else {
      setFeedback({ ok: false, msg: current.hint });
    }
  };

  const handleType = (t) => {
    if (t === current.type) {
      setFeedback({
        ok: true,
        msg: "Super ! Tu as bien reconnu le type de phrase !",
      });
      onStar();
    } else {
      setFeedback({ ok: false, msg: current.hint });
    }
  };

  const next = () => {
    setFeedback(null);
    setIdx((prev) => (prev + 1) % TYPES_EXERCISES.length);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto text-center">
      <div className="flex justify-center gap-2">
        <button
          onClick={() => {
            setMode("punct");
            setIdx(0);
            setFeedback(null);
          }}
          className={`px-4 py-2 rounded-xl font-bold text-sm ${mode === "punct" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}
        >
          Trouver le point (. / ? / !)
        </button>
        <button
          onClick={() => {
            setMode("type");
            setIdx(0);
            setFeedback(null);
          }}
          className={`px-4 py-2 rounded-xl font-bold text-sm ${mode === "type" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}
        >
          Type de phrase
        </button>
      </div>

      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
        Phrase {idx + 1} sur {TYPES_EXERCISES.length}
      </div>

      <div className="bg-indigo-50 border-2 border-indigo-200 rounded-3xl p-6 sm:p-8">
        <p className="text-2xl sm:text-3xl font-black text-indigo-950">
          {current.sentence}{" "}
          {mode === "punct" ? (
            <span className="inline-block w-8 border-b-4 border-indigo-500 ml-1" />
          ) : (
            current.punct
          )}
        </p>
      </div>

      {mode === "punct" ? (
        <div className="grid grid-cols-3 gap-4">
          {[".", "?", "!"].map((p) => (
            <button
              key={p}
              onClick={() => handlePunct(p)}
              className="py-5 rounded-2xl bg-white hover:bg-indigo-100 border-2 border-slate-200 hover:border-indigo-500 font-black text-4xl text-slate-800 shadow-sm transition"
            >
              {p}
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => handleType("declarative")}
            className="py-4 px-4 rounded-2xl bg-sky-200 hover:bg-sky-300 text-sky-950 font-black text-base border-b-4 border-sky-400 transition"
          >
            🔵 Déclarative (raconte)
          </button>
          <button
            onClick={() => handleType("interrogative")}
            className="py-4 px-4 rounded-2xl bg-emerald-200 hover:bg-emerald-300 text-emerald-950 font-black text-base border-b-4 border-emerald-400 transition"
          >
            🟢 Interrogative (question)
          </button>
          <button
            onClick={() => handleType("imperative")}
            className="py-4 px-4 rounded-2xl bg-yellow-200 hover:bg-yellow-300 text-yellow-950 font-black text-base border-b-4 border-yellow-400 transition"
          >
            🟡 Impérative (ordre)
          </button>
        </div>
      )}

      {feedback && (
        <div
          className={`rounded-2xl p-4 flex items-center justify-between gap-3 text-left ${
            feedback.ok
              ? "bg-emerald-50 border-2 border-emerald-300 text-emerald-900"
              : "bg-rose-50 border-2 border-rose-300 text-rose-900"
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.ok ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            )}
            <p className="font-bold text-sm sm:text-base">{feedback.msg}</p>
          </div>
          {feedback.ok && (
            <button
              onClick={next}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm shrink-0 hover:bg-emerald-700"
            >
              Suivant →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// NOUVEAU JEU : LE DÉFI DES CHAMPIONS CE1 (5 QUESTIONS MÉLANGÉES)
// ============================================================================

const QUIZ_POOL = [
  {
    badge: "Passé, présent, futur",
    question:
      "À quel temps est cette phrase : « Cet hiver, nous glisserons avec nos patins. » ?",
    options: ["Passé (jaune)", "Présent (bleu)", "Futur (vert)"],
    correct: 2,
    explanation: "« Cet hiver » + « glisserons » (-ons) = c'est au futur !",
  },
  {
    badge: "Pronoms sujets",
    question: "Par quel pronom remplacer « Jérémy et Louise » ?",
    options: ["il", "elle", "ils", "elles"],
    correct: 2,
    explanation: "Un garçon + une fille = toujours « ils » !",
  },
  {
    badge: "Types de phrases",
    question: "Quel point manque à la fin : « Quelle heure est-il __ » ?",
    options: [".", "?", "!"],
    correct: 1,
    explanation: "C'est une question, il faut un point d'interrogation (?).",
  },
  {
    badge: "Groupe nominal",
    question: "Dans « une petite porte blanche », quel est le NOM (bleu) ?",
    options: ["une", "petite", "porte", "blanche"],
    correct: 2,
    explanation: "Le nom est l'objet : « porte ».",
  },
  {
    badge: "Verbe & négation",
    question: "Quelle phrase est bien à la forme négative ?",
    options: [
      "Kali mange ne pas des feuilles.",
      "Kali ne mange pas des feuilles.",
      "Kali n'mange pas des feuilles.",
    ],
    correct: 1,
    explanation: "On encadre le verbe « mange » avec « ne ... pas ».",
  },
  {
    badge: "Pronoms sujets",
    question: "Par quel pronom remplacer « Les voitures » ?",
    options: ["il", "ils", "elle", "elles"],
    correct: 3,
    explanation: "Une voiture (féminin) + plusieurs = « elles » !",
  },
  {
    badge: "Majuscule & mots",
    question:
      "Combien y a-t-il de mots dans : « Les chats de Lola jouent avec un chouchou. » ?",
    options: ["7 mots", "8 mots", "9 mots", "10 mots"],
    correct: 1,
    explanation:
      "Les(1) chats(2) de(3) Lola(4) jouent(5) avec(6) un(7) chouchou(8).",
  },
];

function MiniQuizGame({ playerName, onClose, onBonusStar }) {
  const [questions] = useState(() =>
    [...QUIZ_POOL].sort(() => Math.random() - 0.5).slice(0, 5),
  );
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const current = questions[step];

  const handleAnswer = (index) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === current.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setFinished(true);
      if (score >= 3) {
        onBonusStar();
      }
    } else {
      setStep((s) => s + 1);
      setSelected(null);
    }
  };

  if (finished) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-lg border-4 border-amber-200 max-w-xl mx-auto text-center space-y-5">
        <Trophy className="w-16 h-16 text-amber-500 mx-auto" />
        <h2 className="text-3xl font-black text-indigo-900">
          Défi terminé, {playerName} !
        </h2>
        <p className="text-2xl font-extrabold text-emerald-600">
          Ton score : {score} / {questions.length}
        </p>
        <p className="text-slate-600 font-medium">
          {score === questions.length
            ? "Score parfait ! Tu es un(e) vrai(e) champion(ne) de grammaire CE1 !"
            : score >= 3
              ? "Super travail ! Tu as gagné une étoile bonus !"
              : "Bon entraînement ! Réessaie pour battre ton record !"}
        </p>
        <button
          onClick={onClose}
          className="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg shadow-md"
        >
          Retour aux leçons
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-2 border-indigo-100 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">
          {current.badge}
        </span>
        <span className="text-sm font-extrabold text-slate-500">
          Question {step + 1} / {questions.length} • Score : {score}
        </span>
      </div>

      <h3 className="text-xl sm:text-2xl font-black text-slate-800">
        {current.question}
      </h3>

      <div className="space-y-3">
        {current.options.map((opt, i) => {
          let style =
            "bg-slate-50 hover:bg-indigo-50 border-slate-200 text-slate-800";
          if (selected !== null) {
            if (i === current.correct) {
              style = "bg-emerald-100 border-emerald-500 text-emerald-950";
            } else if (i === selected) {
              style = "bg-rose-100 border-rose-500 text-rose-950";
            }
          }
          return (
            <button
              key={opt}
              onClick={() => handleAnswer(i)}
              disabled={selected !== null}
              className={`w-full p-4 rounded-2xl border-2 text-left font-bold text-lg transition ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 rounded-2xl p-4 border border-slate-200">
          <p className="font-bold text-sm sm:text-base text-slate-700">
            {selected === current.correct ? "✅ " : "💡 "}
            {current.explanation}
          </p>
          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shrink-0"
          >
            {step + 1 >= questions.length ? "Voir mon score" : "Suivant →"}
          </button>
        </div>
      )}
    </div>
  );
}
