import React, { useState, useEffect } from 'react';
import { Brain, Trophy, BookOpen, Code, Database, Globe, Users, Layers, Layout, FileCode } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuizData {
  [key: string]: Question[];
}

const App: React.FC = () => {
  const [currentSubject, setCurrentSubject] = useState<string>('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);

  const allQuestions: QuizData = {
    html: [
                    {
                        question: "Quel élément HTML est utilisé pour définir le titre le plus important ?",
                        options: ["<heading>", "<h1>", "<head>", "<title>"],
                        correctIndex: 1,
                        explanation: "L'élément <h1> représente le titre de plus haut niveau (le plus important) parmi les six niveaux de titres disponibles en HTML."
                    },
                    {
                        question: "Quel attribut est utilisé pour définir le texte alternatif d'une image ?",
                        options: ["src", "alt", "title", "href"],
                        correctIndex: 1,
                        explanation: "L'attribut alt fournit un texte alternatif pour les images, qui est affiché si l'image ne peut être chargée et qui est utilisé par les lecteurs d'écran."
                    },
                    {
                        question: "Quel élément est utilisé pour créer un lien hypertexte ?",
                        options: ["<hyperlink>", "<link>", "<a>", "<href>"],
                        correctIndex: 2,
                        explanation: "L'élément <a> (anchor) avec son attribut href crée un lien hypertexte vers d'autres pages web, fichiers, emplacements dans la même page, ou toute autre URL."
                    },
                    {
                        question: "Quelle balise est utilisée pour créer un formulaire en HTML ?",
                        options: ["<form>", "<input>", "<fieldset>", "<submit>"],
                        correctIndex: 0,
                        explanation: "La balise <form> est utilisée pour créer un formulaire HTML contenant des éléments interactifs pour recueillir les entrées utilisateur."
                    },
                    {
                        question: "Quelle balise est utilisée pour insérer une image ?",
                        options: ["<picture>", "<img>", "<image>", "<src>"],
                        correctIndex: 1,
                        explanation: "La balise <img> est utilisée pour intégrer une image dans une page HTML. Elle nécessite un attribut src pour spécifier le chemin de l'image."
                    },
                    {
                        question: "Quelle balise sémantique représente une section autonome comme un article ou un blog post ?",
                        options: ["<div>", "<section>", "<article>", "<aside>"],
                        correctIndex: 2,
                        explanation: "L'élément <article> est utilisé pour du contenu indépendant, pouvant être redistribué ou réutilisé, comme un article de blog, une news ou un commentaire."
                    },
                    {
                        question: "Quel attribut permet de spécifier l'URL de destination d'un lien ?",
                        options: ["src", "href", "link", "to"],
                        correctIndex: 1,
                        explanation: "L'attribut href (hypertext reference) indique l'URL vers laquelle le lien pointe. Il est obligatoire pour les éléments <a>."
                    },
                    {
                        question: "Quelle balise est utilisée pour définir un paragraphe ?",
                        options: ["<p>", "<para>", "<text>", "<div>"],
                        correctIndex: 0,
                        explanation: "La balise <p> est utilisée pour définir un paragraphe. Elle ajoute automatiquement un espace avant et après le contenu."
                    },
                    {
                        question: "Quelle balise permet d'insérer une ligne horizontale ?",
                        options: ["<line>", "<hr>", "<break>", "<horizontal>"],
                        correctIndex: 1,
                        explanation: "La balise <hr> insère un séparateur horizontal. C'est une balise auto-fermante et sémantique."
                    },
                    {
                        question: "Quelle balise est utilisée pour du texte en italique avec une emphase ?",
                        options: ["<i>", "<em>", "<italic>", "<strong>"],
                        correctIndex: 1,
                        explanation: "L'élément <em> (emphasized) met en valeur un texte avec une intonation différente. Il est préféré à <i> pour l'accessibilité."
                    },
                    {
                        question: "Quelle balise est utilisée pour du texte en gras avec importance ?",
                        options: ["<b>", "<strong>", "<bold>", "<mark>"],
                        correctIndex: 1,
                        explanation: "L'élément <strong> indique une forte importance. Il est préféré à <b> pour un contenu sémantique."
                    },
                    {
                        question: "Quel attribut permet d'ouvrir un lien dans un nouvel onglet ?",
                        options: ["target=\"_blank\"", "new=\"true\"", "open=\"new\"", "window=\"new\""],
                        correctIndex: 0,
                        explanation: "L'attribut target=\"_blank\" ouvre le lien dans un nouvel onglet ou fenêtre. À utiliser avec rel=\"noopener\" pour la sécurité."
                    },
                    {
                        question: "Quelle balise est utilisée pour créer une liste non ordonnée ?",
                        options: ["<ul>", "<ol>", "<li>", "<list>"],
                        correctIndex: 0,
                        explanation: "La balise <ul> (unordered list) crée une liste à puces. Les éléments de la liste sont définis avec <li>."
                    },
                    {
                        question: "Quelle balise est utilisée pour créer une liste ordonnée ?",
                        options: ["<ol>", "<ul>", "<dl>", "<list>"],
                        correctIndex: 0,
                        explanation: "La balise <ol> (ordered list) crée une liste numérotée. Par défaut, elle utilise des chiffres arabes."
                    },
                    {
                        question: "Quelle balise est utilisée pour un élément de liste ?",
                        options: ["<li>", "<item>", "<list>", "<elem>"],
                        correctIndex: 0,
                        explanation: "La balise <li> (list item) est utilisée à l'intérieur de <ul>, <ol> ou <dl> pour définir un élément de liste."
                    },
                    {
                        question: "Quelle balise est utilisée pour une citation en bloc ?",
                        options: ["<quote>", "<blockquote>", "<cite>", "<q>"],
                        correctIndex: 1,
                        explanation: "La balise <blockquote> est utilisée pour une citation longue extraite d'une autre source. Elle est généralement indentée."
                    },
                    {
                        question: "Quelle balise est utilisée pour une citation en ligne ?",
                        options: ["<q>", "<quote>", "<cite>", "<blockquote>"],
                        correctIndex: 0,
                        explanation: "La balise <q> est utilisée pour une courte citation en ligne. Le navigateur ajoute souvent des guillemets automatiquement."
                    },
                    {
                        question: "Quelle balise est utilisée pour indiquer un code informatique ?",
                        options: ["<code>", "<pre>", "<kbd>", "<samp>"],
                        correctIndex: 0,
                        explanation: "La balise <code> est utilisée pour du code source court, en ligne. Pour un bloc, on utilise <pre>."
                    },
                    {
                        question: "Quelle balise préserve les espaces et les sauts de ligne ?",
                        options: ["<code>", "<pre>", "<text>", "<format>"],
                        correctIndex: 1,
                        explanation: "La balise <pre> (préformaté) affiche le texte exactement comme il est écrit dans le code, y compris les espaces multiples."
                    },
                    {
                        question: "Quelle balise est utilisée pour représenter une entrée clavier ?",
                        options: ["<key>", "<kbd>", "<input>", "<code>"],
                        correctIndex: 1,
                        explanation: "La balise <kbd> (keyboard) est utilisée pour représenter une entrée utilisateur au clavier, comme <kbd>Ctrl</kbd> + <kbd>C</kbd>."
                    },
                    {
                        question: "Quelle balise est utilisée pour un tableau ?",
                        options: ["<table>", "<tr>", "<td>", "<div>"],
                        correctIndex: 0,
                        explanation: "La balise <table> est utilisée pour créer un tableau. Elle contient des lignes <tr> et des cellules <td> ou <th>."
                    },
                    {
                        question: "Quelle balise est utilisée pour une ligne de tableau ?",
                        options: ["<tr>", "<td>", "<th>", "<row>"],
                        correctIndex: 0,
                        explanation: "La balise <tr> (table row) définit une ligne dans un tableau. Elle contient des cellules <td> ou <th>."
                    },
                    {
                        question: "Quelle balise est utilisée pour une cellule de tableau normale ?",
                        options: ["<td>", "<th>", "<cell>", "<data>"],
                        correctIndex: 0,
                        explanation: "La balise <td> (table data) définit une cellule de données dans un tableau."
                    },
                    {
                        question: "Quelle balise est utilisée pour une cellule d'en-tête de tableau ?",
                        options: ["<th>", "<td>", "<head>", "<header>"],
                        correctIndex: 0,
                        explanation: "La balise <th> (table header) définit une cellule d'en-tête. Elle est généralement affichée en gras et centrée."
                    },
                    {
                        question: "Quelle balise est utilisée pour grouper l'en-tête d'un tableau ?",
                        options: ["<thead>", "<head>", "<header>", "<thgroup>"],
                        correctIndex: 0,
                        explanation: "La balise <thead> regroupe les lignes d'en-tête d'un tableau. Elle est utilisée avec <tbody> et <tfoot>."
                    },
                    {
                        question: "Quelle balise est utilisée pour grouper le corps d'un tableau ?",
                        options: ["<tbody>", "<body>", "<content>", "<rows>"],
                        correctIndex: 0,
                        explanation: "La balise <tbody> regroupe les lignes principales du tableau. Elle permet un meilleur contrôle CSS et d'impression."
                    },
                    {
                        question: "Quelle balise est utilisée pour un pied de tableau ?",
                        options: ["<tfoot>", "<foot>", "<footer>", "<bottom>"],
                        correctIndex: 0,
                        explanation: "La balise <tfoot> regroupe les lignes de bas de tableau, souvent utilisées pour des totaux."
                    },
                    {
                        question: "Quelle balise est utilisée pour un groupe de légendes de formulaire ?",
                        options: ["<legend>", "<label>", "<caption>", "<title>"],
                        correctIndex: 0,
                        explanation: "La balise <legend> est utilisée à l'intérieur de <fieldset> pour définir une légende pour le groupe de champs."
                    },
                    {
                        question: "Quelle balise est utilisée pour un groupe de champs de formulaire ?",
                        options: ["<group>", "<fieldset>", "<div>", "<section>"],
                        correctIndex: 1,
                        explanation: "La balise <fieldset> regroupe visuellement et sémantiquement des champs de formulaire associés."
                    },
                    {
                        question: "Quelle balise est utilisée pour un champ de saisie de texte ?",
                        options: ["<input>", "<text>", "<textfield>", "<type>"],
                        correctIndex: 0,
                        explanation: "La balise <input type=\"text\"> est utilisée pour un champ de saisie de texte simple."
                    },
                    {
                        question: "Quelle balise est utilisée pour une zone de texte multi-lignes ?",
                        options: ["<input>", "<textarea>", "<text>", "<content>"],
                        correctIndex: 1,
                        explanation: "La balise <textarea> permet à l'utilisateur de saisir plusieurs lignes de texte. Elle peut être redimensionnée."
                    },
                    {
                        question: "Quelle balise est utilisée pour un bouton d'envoi de formulaire ?",
                        options: ["<button>", "<submit>", "<input type=\"submit\">", "Les deux : <button> et <input type=\"submit\">"],
                        correctIndex: 3,
                        explanation: "On peut utiliser <button type=\"submit\"> ou <input type=\"submit\">. <button> offre plus de flexibilité en CSS."
                    },
                    {
                        question: "Quelle balise est utilisée pour un menu déroulant ?",
                        options: ["<dropdown>", "<select>", "<list>", "<menu>"],
                        correctIndex: 1,
                        explanation: "La balise <select> crée un menu déroulant. Elle contient des éléments <option> pour chaque choix."
                    },
                    {
                        question: "Quelle balise est utilisée pour une option dans un <select> ?",
                        options: ["<option>", "<item>", "<choice>", "<value>"],
                        correctIndex: 0,
                        explanation: "La balise <option> définit un choix dans un élément <select> ou <datalist>."
                    },
                    {
                        question: "Quelle balise est utilisée pour un champ caché ?",
                        options: ["<hidden>", "<input type=\"hidden\">", "<secret>", "<data>"],
                        correctIndex: 1,
                        explanation: "L'élément <input type=\"hidden\"> permet d'envoyer des données au serveur sans les afficher à l'utilisateur."
                    },
                    {
                        question: "Quelle balise est utilisée pour un bouton radio ?",
                        options: ["<radio>", "<input type=\"radio\">", "<button radio>", "<choice>"],
                        correctIndex: 1,
                        explanation: "L'élément <input type=\"radio\"> permet de sélectionner une option parmi plusieurs. Les boutons du même groupe ont le même 'name'."
                    },
                    {
                        question: "Quelle balise est utilisée pour une case à cocher ?",
                        options: ["<checkbox>", "<input type=\"checkbox\">", "<check>", "<toggle>"],
                        correctIndex: 1,
                        explanation: "L'élément <input type=\"checkbox\"> permet de sélectionner une ou plusieurs options dans une liste."
                    },
                    {
                        question: "Quelle balise est utilisée pour un bouton de réinitialisation ?",
                        options: ["<reset>", "<input type=\"reset\">", "<clear>", "<button reset>"],
                        correctIndex: 1,
                        explanation: "L'élément <input type=\"reset\"> remet tous les champs du formulaire à leurs valeurs initiales."
                    },
                    {
                        question: "Quelle balise est utilisée pour un champ de mot de passe ?",
                        options: ["<input type=\"text\">", "<input type=\"password\">", "<password>", "<secret>"],
                        correctIndex: 1,
                        explanation: "L'élément <input type=\"password\"> masque les caractères saisis par des points ou des astérisques."
                    },
                    {
                        question: "Quelle balise est utilisée pour un champ de recherche ?",
                        options: ["<input type=\"text\">", "<input type=\"search\">", "<search>", "<query>"],
                        correctIndex: 1,
                        explanation: "L'élément <input type=\"search\"> est sémantiquement destiné à la recherche. Peut afficher une croix de suppression."
                    },
                    {
                        question: "Quelle balise est utilisée pour un champ de courriel ?",
                        options: ["<input type=\"text\">", "<input type=\"email\">", "<email>", "<input type=\"courriel\">"],
                        correctIndex: 1,
                        explanation: "L'élément <input type=\"email\"> valide automatiquement le format de l'adresse e-mail saisie."
                    },
                    {
                        question: "Quelle balise est utilisée pour un champ de numéro ?",
                        options: ["<input type=\"text\">", "<input type=\"number\">", "<number>", "<input type=\"int\">"],
                        correctIndex: 1,
                        explanation: "L'élément <input type=\"number\"> permet de saisir un nombre. Affiche des flèches de contrôle sur la plupart des navigateurs."
                    },
                    {
                        question: "Quelle balise est utilisée pour un sélecteur de couleur ?",
                        options: ["<input type=\"color\">", "<color>", "<picker>", "<input type=\"picker\">"],
                        correctIndex: 0,
                        explanation: "L'élément <input type=\"color\"> ouvre un sélecteur de couleur natif dans le navigateur."
                    },
                    {
                        question: "Quelle balise est utilisée pour un sélecteur de date ?",
                        options: ["<input type=\"date\">", "<date>", "<calendar>", "<input type=\"time\">"],
                        correctIndex: 0,
                        explanation: "L'élément <input type=\"date\"> affiche un sélecteur de date natif (dépend du navigateur)."
                    },
                    {
                        question: "Quelle balise est utilisée pour un sélecteur de fichier ?",
                        options: ["<input type=\"file\">", "<file>", "<upload>", "<input type=\"upload\">"],
                        correctIndex: 0,
                        explanation: "L'élément <input type=\"file\"> permet à l'utilisateur de sélectionner un ou plusieurs fichiers pour téléchargement."
                    },
                    {
                        question: "Quelle balise est utilisée pour un sélecteur de plage (slider) ?",
                        options: ["<input type=\"range\">", "<slider>", "<input type=\"slider\">", "<range>"],
                        correctIndex: 0,
                        explanation: "L'élément <input type=\"range\"> crée un curseur pour sélectionner une valeur dans un intervalle."
                    },
                    {
                        question: "Quelle balise est utilisée pour un label associé à un champ ?",
                        options: ["<label>", "<legend>", "<title>", "<caption>"],
                        correctIndex: 0,
                        explanation: "La balise <label> est liée à un champ via l'attribut 'for' (valeur = id du champ). Améliore l'accessibilité."
                    },
                    {
                        question: "Quelle balise est utilisée pour une barre de progression ?",
                        options: ["<progress>", "<bar>", "<meter>", "<status>"],
                        correctIndex: 0,
                        explanation: "La balise <progress> indique l'avancement d'une tâche. Utilisez <meter> pour une mesure scalaire."
                    },
                    {
                        question: "Quelle balise est utilisée pour une mesure scalaire (ex: espace disque) ?",
                        options: ["<meter>", "<progress>", "<bar>", "<gauge>"],
                        correctIndex: 0,
                        explanation: "La balise <meter> affiche une mesure scalaire dans un intervalle connu (ex: 200 Mo sur 1 Go)."
                    },
                    {
                        question: "Quelle balise est utilisée pour un commentaire dans le code HTML ?",
                        options: ["//", "/* */", "<!-- -->", "<comment>"],
                        correctIndex: 2,
                        explanation: "Les commentaires HTML sont écrits <!-- Mon commentaire --> et ne s'affichent pas dans le navigateur."
                    },
                    {
                        question: "Quelle balise est utilisée pour définir le titre du document visible dans l'onglet ?",
                        options: ["<h1>", "<title>", "<head>", "<header>"],
                        correctIndex: 1,
                        explanation: "La balise <title> définit le titre du document, affiché dans l'onglet du navigateur et par les moteurs de recherche."
                    },
                    {
                        question: "Quelle balise est utilisée pour des métadonnées (charset, viewport) ?",
                        options: ["<meta>", "<data>", "<info>", "<head>"],
                        correctIndex: 0,
                        explanation: "La balise <meta> est utilisée dans <head> pour définir des métadonnées comme le charset, le viewport, ou les descriptions."
                    },
                    {
                        question: "Quelle balise est utilisée pour lier une feuille de style CSS ?",
                        options: ["<css>", "<style>", "<link>", "<stylesheet>"],
                        correctIndex: 2,
                        explanation: "La balise <link rel=\"stylesheet\" href=\"style.css\"> est utilisée pour lier un fichier CSS externe."
                    },
                    {
                        question: "Quelle balise est utilisée pour insérer du code JavaScript ?",
                        options: ["<js>", "<script>", "<javascript>", "<code>"],
                        correctIndex: 1,
                        explanation: "La balise <script> est utilisée pour intégrer ou référencer du code JavaScript."
                    },
                    {
                        question: "Quelle balise est utilisée pour un en-tête de page ?",
                        options: ["<header>", "<head>", "<h1>", "<top>"],
                        correctIndex: 0,
                        explanation: "La balise <header> est une section sémantique pour l'en-tête d'une page ou d'une section."
                    },
                    {
                        question: "Quelle balise est utilisée pour un pied de page ?",
                        options: ["<footer>", "<foot>", "<bottom>", "<end>"],
                        correctIndex: 0,
                        explanation: "La balise <footer> contient généralement des informations comme les coordonnées, droits d'auteur, etc."
                    },
                    {
                        question: "Quelle balise est utilisée pour une section latérale ?",
                        options: ["<aside>", "<sidebar>", "<side>", "<panel>"],
                        correctIndex: 0,
                        explanation: "La balise <aside> est utilisée pour du contenu indirectement lié au contenu principal, comme des publicités ou des liens connexes."
                    },
                    {
                        question: "Quelle balise est utilisée pour une section générique ?",
                        options: ["<div>", "<section>", "<span>", "<block>"],
                        correctIndex: 1,
                        explanation: "La balise <section> est utilisée pour un groupe thématique de contenu. Elle est plus sémantique que <div>."
                    },
                    {
                        question: "Quelle balise est utilisée pour un conteneur générique en ligne ?",
                        options: ["<div>", "<span>", "<block>", "<container>"],
                        correctIndex: 1,
                        explanation: "La balise <span> est un conteneur générique en ligne, souvent utilisé pour styliser une partie de texte."
                    },
                    {
                        question: "Quelle balise est utilisée pour un conteneur générique en bloc ?",
                        options: ["<div>", "<span>", "<block>", "<container>"],
                        correctIndex: 0,
                        explanation: "La balise <div> est un conteneur générique en bloc, utilisé pour regrouper des éléments et appliquer du style."
                    },
                    {
                        question: "Quelle balise est utilisée pour une citation avec auteur ?",
                        options: ["<cite>", "<q>", "<blockquote>", "Les deux : <blockquote> et <cite>"],
                        correctIndex: 3,
                        explanation: "On utilise <blockquote> pour la citation et <cite> pour le titre de l'œuvre ou l'auteur."
                    },
                    {
                        question: "Quelle balise est utilisée pour indiquer une abréviation ?",
                        options: ["<abbr>", "<acronym>", "<short>", "<def>"],
                        correctIndex: 0,
                        explanation: "La balise <abbr> est utilisée pour une abréviation. L'attribut 'title' peut donner la forme complète."
                    },
                    {
                        question: "Quelle balise est utilisée pour un texte supprimé ?",
                        options: ["<del>", "<s>", "<strike>", "Les deux : <del> et <s>"],
                        correctIndex: 3,
                        explanation: "<del> indique un texte supprimé (avec sémantique). <s> est utilisé pour du texte obsolète ou incorrect."
                    },
                    {
                        question: "Quelle balise est utilisée pour un texte inséré ?",
                        options: ["<ins>", "<add>", "<new>", "<u>"],
                        correctIndex: 0,
                        explanation: "La balise <ins> indique un texte ajouté. Elle est souvent affichée soulignée."
                    },
                    {
                        question: "Quelle balise est utilisée pour un texte surligné ?",
                        options: ["<mark>", "<highlight>", "<strong>", "<em>"],
                        correctIndex: 0,
                        explanation: "La balise <mark> est utilisée pour surligner du texte pour référence ou pertinence, comme une recherche."
                    },
                    {
                        question: "Quelle balise est utilisée pour un texte petit ?",
                        options: ["<small>", "<tiny>", "<mini>", "<sub>"],
                        correctIndex: 0,
                        explanation: "La balise <small> est utilisée pour du texte secondaire comme les mentions légales. Elle a une signification sémantique."
                    }
                ],
            css: [
                    {
                        question: "Quelle propriété CSS est utilisée pour changer la couleur d'arrière-plan d'un élément ?",
                        options: ["color", "bgcolor", "background-color", "background-image"],
                        correctIndex: 2,
                        explanation: "La propriété background-color définit la couleur d'arrière-plan d'un élément. La propriété color, quant à elle, définit la couleur du texte."
                    },
                    {
                        question: "Comment sélectionner un élément avec l'id 'header' ?",
                        options: ["#header", ".header", "header", "*header"],
                        correctIndex: 0,
                        explanation: "Le sélecteur #header cible l'élément avec l'attribut id='header'. Le point (.) est utilisé pour les classes et aucun préfixe pour les balises."
                    },
                    {
                        question: "Quelle règle CSS permet de centrer un élément de type bloc horizontalement ?",
                        options: ["align: center;", "text-align: center;", "margin: auto;", "center: true;"],
                        correctIndex: 2,
                        explanation: "margin: auto; centre un élément bloc horizontalement dans son conteneur en répartissant équitablement l'espace disponible à gauche et à droite."
                    },
                    {
                        question: "Quelle propriété est utilisée pour changer la police d'un texte ?",
                        options: ["text-style", "font-family", "text-font", "font-style"],
                        correctIndex: 1,
                        explanation: "La propriété font-family permet de spécifier la police de caractères à utiliser pour le texte."
                    },
                    {
                        question: "Quelle propriété permet d'ajouter un espacement entre les lettres ?",
                        options: ["line-height", "letter-spacing", "word-spacing", "text-spacing"],
                        correctIndex: 1,
                        explanation: "La propriété letter-spacing contrôle l'espacement entre les caractères d'un texte."
                    },
                    {
                        question: "Quelle propriété permet de changer la taille du texte ?",
                        options: ["text-size", "font-size", "text-font", "size"],
                        correctIndex: 1,
                        explanation: "La propriété font-size permet de définir la taille du texte. On peut utiliser px, em, rem, %, etc."
                    },
                    {
                        question: "Quel sélecteur cible tous les éléments de classe 'btn' ?",
                        options: [".btn", "#btn", "btn", "*btn"],
                        correctIndex: 0,
                        explanation: "Le sélecteur .btn cible tous les éléments ayant la classe 'btn'. Le # est pour les id."
                    },
                    {
                        question: "Quelle propriété permet de cacher un élément et de le retirer du flux de document ?",
                        options: ["visibility: hidden;", "display: none;", "opacity: 0;", "hidden"],
                        correctIndex: 1,
                        explanation: "display: none; retire complètement l'élément du flux. visibility: hidden; le cache mais garde sa place."
                    },
                    {
                        question: "Quelle propriété permet de rendre un élément en ligne ?",
                        options: ["display: block;", "display: inline;", "float: left;", "position: relative;"],
                        correctIndex: 1,
                        explanation: "display: inline; rend l'élément en ligne. Il ne prend que la place nécessaire et ne peut pas avoir de largeur/hauteur définie."
                    },
                    {
                        question: "Quelle propriété permet de rendre un élément en bloc ?",
                        options: ["display: inline;", "display: block;", "display: flex;", "display: table;"],
                        correctIndex: 1,
                        explanation: "display: block; rend l'élément en bloc. Il prend toute la largeur disponible et passe à la ligne suivante."
                    },
                    {
                        question: "Quelle unité CSS est relative à la taille de la police du parent ?",
                        options: ["px", "em", "rem", "vh"],
                        correctIndex: 1,
                        explanation: "L'unité 'em' est relative à la taille de police de l'élément parent. 1em = taille actuelle du texte."
                    },
                    {
                        question: "Quelle unité CSS est relative à la taille de la police racine (html) ?",
                        options: ["em", "px", "rem", "vw"],
                        correctIndex: 2,
                        explanation: "L'unité 'rem' (root em) est basée sur la taille de police de l'élément racine <html>, pas sur le parent."
                    },
                    {
                        question: "Quelle propriété permet d'ajouter une bordure ?",
                        options: ["border", "outline", "frame", "line"],
                        correctIndex: 0,
                        explanation: "La propriété border permet de définir une bordure avec style, épaisseur et couleur. Ex: border: 1px solid black;"
                    },
                    {
                        question: "Quelle propriété permet de définir l'espacement entre les cellules d'un tableau ?",
                        options: ["padding", "margin", "border-spacing", "cell-spacing"],
                        correctIndex: 2,
                        explanation: "border-spacing définit l'espace entre les bordures des cellules d'un tableau. Fonctionne uniquement avec border-collapse: separate;"
                    },
                    {
                        question: "Quelle propriété permet de changer le curseur de la souris ?",
                        options: ["mouse", "cursor", "pointer", "hover"],
                        correctIndex: 1,
                        explanation: "La propriété cursor permet de définir le style du curseur. Ex: cursor: pointer; pour un lien cliquable."
                    },
                    {
                        question: "Quelle propriété permet d'appliquer une ombre au texte ?",
                        options: ["text-shadow", "box-shadow", "shadow", "text-outline"],
                        correctIndex: 0,
                        explanation: "text-shadow permet d'ajouter une ombre au texte. Syntaxe : text-shadow: 2px 2px 4px rgba(0,0,0,0.5);"
                    },
                    {
                        question: "Quelle propriété permet d'appliquer une ombre à un élément ?",
                        options: ["text-shadow", "box-shadow", "element-shadow", "shadow"],
                        correctIndex: 1,
                        explanation: "box-shadow permet d'ajouter une ombre autour d'un élément. Très utilisée pour les effets de profondeur."
                    },
                    {
                        question: "Quelle propriété permet de changer la transparence d'un élément ?",
                        options: ["opacity", "visibility", "transparent", "alpha"],
                        correctIndex: 0,
                        explanation: "La propriété opacity (0 à 1) contrôle la transparence. 0 = complètement transparent, 1 = opaque."
                    },
                    {
                        question: "Quelle propriété permet de positionner un élément de manière absolue ?",
                        options: ["position: relative;", "position: fixed;", "position: absolute;", "position: static;"],
                        correctIndex: 2,
                        explanation: "position: absolute; positionne l'élément par rapport à son ancêtre positionné (ou le body). Il est retiré du flux normal."
                    },
                    {
                        question: "Quelle propriété permet de positionner un élément par rapport à la fenêtre ?",
                        options: ["position: absolute;", "position: fixed;", "position: sticky;", "position: relative;"],
                        correctIndex: 1,
                        explanation: "position: fixed; fixe l'élément par rapport à la fenêtre. Il ne bouge pas lors du défilement."
                    },
                    {
                        question: "Quelle propriété permet de créer un effet de collage (sticky) ?",
                        options: ["position: sticky;", "position: fixed;", "position: relative;", "float: sticky;"],
                        correctIndex: 0,
                        explanation: "position: sticky; combine relative et fixed. L'élément reste relatif jusqu'à un certain point, puis devient fixe."
                    },
                    {
                        question: "Quelle propriété permet de définir l'ordre d'empilement des éléments ?",
                        options: ["z-index", "stack-order", "layer", "order"],
                        correctIndex: 0,
                        explanation: "z-index définit l'ordre d'empilement des éléments positionnés. Plus la valeur est élevée, plus l'élément est au-dessus."
                    },
                    {
                        question: "Quelle propriété permet de cacher le débordement d'un élément ?",
                        options: ["overflow: hidden;", "clip", "visibility: hidden;", "max-height"],
                        correctIndex: 0,
                        explanation: "overflow: hidden; cache tout contenu qui dépasse les limites de l'élément."
                    },
                    {
                        question: "Quelle propriété permet de centrer un texte horizontalement ?",
                        options: ["margin: auto;", "text-align: center;", "align-text: center;", "center: true;"],
                        correctIndex: 1,
                        explanation: "text-align: center; centre le texte à l'intérieur d'un élément. Cela fonctionne sur les éléments de type bloc."
                    },
                    {
                        question: "Quelle propriété permet de définir l'interligne ?",
                        options: ["line-height", "text-height", "spacing", "paragraph-height"],
                        correctIndex: 0,
                        explanation: "line-height contrôle l'espace vertical entre les lignes de texte. Peut être un nombre, un pourcentage ou une unité."
                    },
                    {
                        question: "Quelle propriété permet de changer la casse du texte ?",
                        options: ["text-transform", "case", "font-case", "text-case"],
                        correctIndex: 0,
                        explanation: "text-transform permet de mettre le texte en majuscules (uppercase), minuscules (lowercase), ou capitales (capitalize)."
                    },
                    {
                        question: "Quelle propriété permet d'ajouter un dégradé de couleur ?",
                        options: ["color", "background", "background-image", "gradient"],
                        correctIndex: 2,
                        explanation: "background-image: linear-gradient(...) permet de créer un dégradé. background-color ne permet pas de dégradé."
                    },
                    {
                        question: "Quelle propriété permet de redimensionner un élément avec la souris ?",
                        options: ["resize", "scale", "drag", "editable"],
                        correctIndex: 0,
                        explanation: "resize: both; permet à l'utilisateur de redimensionner un élément (souvent utilisé avec overflow: auto)."
                    },
                    {
                        question: "Quelle propriété permet d'empêcher la sélection de texte ?",
                        options: ["user-select: none;", "select: none;", "unselectable", "not-selectable"],
                        correctIndex: 0,
                        explanation: "user-select: none; empêche l'utilisateur de sélectionner le texte. Utile pour les interfaces personnalisées."
                    },
                    {
                        question: "Quelle propriété permet d'appliquer une transformation (rotation, échelle) ?",
                        options: ["transform", "animate", "effect", "style"],
                        correctIndex: 0,
                        explanation: "transform permet d'appliquer des transformations 2D ou 3D : rotate(), scale(), translate(), skew(), etc."
                    },
                    {
                        question: "Quelle propriété permet d'arrondir les coins d'un élément ?",
                        options: ["border-radius", "corner-radius", "border-corner", "round"],
                        correctIndex: 0,
                        explanation: "border-radius permet d'arrondir les coins d'un élément. On peut définir une valeur unique ou par coin."
                    },
                    {
                        question: "Quelle propriété permet de définir la boîte de modèle (content-box ou border-box) ?",
                        options: ["box-sizing", "model", "box-model", "size"],
                        correctIndex: 0,
                        explanation: "box-sizing: border-box; fait que padding et border sont inclus dans la largeur/hauteur. Très utile en responsive."
                    },
                    {
                        question: "Quelle propriété permet de définir l'espace à l'intérieur d'un élément ?",
                        options: ["margin", "padding", "space", "inner-space"],
                        correctIndex: 1,
                        explanation: "padding définit l'espace entre le contenu et la bordure d'un élément."
                    },
                    {
                        question: "Quelle propriété permet de définir l'espace à l'extérieur d'un élément ?",
                        options: ["padding", "margin", "space", "outer-space"],
                        correctIndex: 1,
                        explanation: "margin définit l'espace autour de l'élément, entre lui et les autres éléments voisins."
                    },
                    {
                        question: "Quel sélecteur cible les éléments enfants directs ?",
                        options: [">", " ", "+", "~"],
                        correctIndex: 0,
                        explanation: "Le sélecteur > cible les enfants directs. Ex: div > p sélectionne les <p> directement dans un <div>."
                    },
                    {
                        question: "Quel sélecteur cible les frères suivants ?",
                        options: ["+", ">", "~", " "],
                        correctIndex: 0,
                        explanation: "Le sélecteur + cible le frère immédiatement suivant. Ex: h1 + p sélectionne le <p> juste après un <h1>."
                    },
                    {
                        question: "Quel sélecteur cible tous les frères suivants ?",
                        options: ["~", "+", ">", " "],
                        correctIndex: 0,
                        explanation: "Le sélecteur ~ cible tous les frères suivants d'un élément. Ex: h1 ~ p sélectionne tous les <p> après un <h1>."
                    },
                    {
                        question: "Quelle propriété permet de définir une police personnalisée ?",
                        options: ["@font-face", "@import-font", "custom-font", "font-src"],
                        correctIndex: 0,
                        explanation: "@font-face permet de charger une police personnalisée à partir d'un fichier (woff, ttf, etc)."
                    },
                    {
                        question: "Quelle propriété permet de contrôler le retour à la ligne ?",
                        options: ["word-wrap", "white-space", "line-break", "text-wrap"],
                        correctIndex: 1,
                        explanation: "white-space contrôle comment les espaces et les retours à la ligne sont gérés. Ex: white-space: nowrap; empêche le retour à la ligne."
                    },
                    {
                        question: "Quelle propriété permet d'empêcher un saut de page en CSS imprimé ?",
                        options: ["page-break-inside: avoid;", "break-inside: avoid;", "no-page-break", "avoid-page"],
                        correctIndex: 1,
                        explanation: "break-inside: avoid; empêche un saut de page à l'intérieur d'un élément lors de l'impression."
                    },
                    {
                        question: "Quelle propriété permet de définir la taille de l'arrière-plan ?",
                        options: ["background-size", "bg-size", "size", "image-size"],
                        correctIndex: 0,
                        explanation: "background-size permet de contrôler la taille de l'image d'arrière-plan. Valeurs courantes : cover, contain, 100% 100%."
                    },
                    {
                        question: "Quelle propriété permet de répéter l'arrière-plan ?",
                        options: ["background-repeat", "repeat", "bg-repeat", "repeat-background"],
                        correctIndex: 0,
                        explanation: "background-repeat: no-repeat; empêche la répétition. Par défaut, l'image d'arrière-plan se répète."
                    },
                    {
                        question: "Quelle propriété permet de centrer un élément avec Flexbox ?",
                        options: ["justify-content: center;", "align-items: center;", "Les deux", "flex-center: true;"],
                        correctIndex: 2,
                        explanation: "justify-content: center; centre horizontalement. align-items: center; centre verticalement. Les deux sont souvent utilisés ensemble."
                    },
                    {
                        question: "Quelle propriété permet de définir la direction d'un conteneur Flex ?",
                        options: ["flex-direction", "direction", "flex-flow", "order"],
                        correctIndex: 0,
                        explanation: "flex-direction peut être row (horizontal) ou column (vertical). row-reverse et column-reverse inversent l'ordre."
                    },
                    {
                        question: "Quelle propriété permet de définir la taille flexible d'un élément Flex ?",
                        options: ["flex", "size", "grow", "flex-grow"],
                        correctIndex: 0,
                        explanation: "flex est un raccourci pour flex-grow, flex-shrink et flex-basis. Ex: flex: 1; permet à l'élément de s'étendre."
                    },
                    {
                        question: "Quelle propriété permet d'empêcher un élément Flex de rétrécir ?",
                        options: ["flex-shrink: 0;", "flex-grow: 1;", "flex: none;", "min-width: auto;"],
                        correctIndex: 0,
                        explanation: "flex-shrink: 0; empêche l'élément de rétrécir lorsque l'espace est limité."
                    },
                    {
                        question: "Quelle propriété permet d'aligner les éléments sur l'axe croisé dans Flexbox ?",
                        options: ["align-items", "justify-content", "align-content", "flex-align"],
                        correctIndex: 0,
                        explanation: "align-items contrôle l'alignement sur l'axe croisé (vertical si row, horizontal si column)."
                    },
                    {
                        question: "Quelle propriété permet d'aligner les lignes dans un conteneur Flex multi-lignes ?",
                        options: ["align-content", "align-items", "justify-content", "flex-wrap"],
                        correctIndex: 0,
                        explanation: "align-content distribue l'espace entre les lignes dans un conteneur Flex avec flex-wrap: wrap."
                    },
                    {
                        question: "Quelle propriété permet d'activer la disposition en grille (Grid) ?",
                        options: ["display: grid;", "display: flex;", "display: block;", "display: table;"],
                        correctIndex: 0,
                        explanation: "display: grid; transforme un élément en conteneur de grille. Les enfants deviennent des éléments de grille."
                    },
                    {
                        question: "Quelle propriété permet de définir les colonnes d'une grille ?",
                        options: ["grid-template-columns", "grid-columns", "columns", "template-columns"],
                        correctIndex: 0,
                        explanation: "grid-template-columns: 1fr 2fr 1fr; définit la taille des colonnes de la grille."
                    },
                    {
                        question: "Quelle propriété permet de définir les lignes d'une grille ?",
                        options: ["grid-template-rows", "grid-rows", "rows", "template-rows"],
                        correctIndex: 0,
                        explanation: "grid-template-rows: 100px 1fr; définit la taille des lignes de la grille."
                    },
                    {
                        question: "Quelle propriété permet de placer un élément sur une zone de grille ?",
                        options: ["grid-area", "grid-cell", "area", "place-in"],
                        correctIndex: 0,
                        explanation: "grid-area permet de définir la position et l'étendue d'un élément dans la grille (ligne, colonne, span)."
                    },
                    {
                        question: "Quelle règle permet d'appliquer du CSS selon la taille de l'écran ?",
                        options: ["@media", "@screen", "@responsive", "@query"],
                        correctIndex: 0,
                        explanation: "@media permet de définir des règles CSS conditionnelles selon la taille de l'écran, l'orientation, etc."
                    },
                    {
                        question: "Quelle unité CSS représente 1% de la largeur de la fenêtre ?",
                        options: ["vh", "vw", "vmin", "vmax"],
                        correctIndex: 1,
                        explanation: "1vw = 1% de la largeur de la fenêtre. 1vh = 1% de la hauteur."
                    },
                    {
                        question: "Quelle unité CSS représente 1% de la hauteur de la fenêtre ?",
                        options: ["vh", "vw", "px", "em"],
                        correctIndex: 0,
                        explanation: "1vh = 1% de la hauteur de la fenêtre. Très utile pour les designs full-height."
                    },
                    {
                        question: "Quelle propriété permet d'ajouter une transition fluide ?",
                        options: ["transition", "animate", "effect", "move"],
                        correctIndex: 0,
                        explanation: "transition: all 0.3s ease; permet d'animer en douceur les changements de propriété (hover, focus, etc)."
                    },
                    {
                        question: "Quelle propriété permet de définir une animation personnalisée ?",
                        options: ["@keyframes", "@animate", "@animation", "@move"],
                        correctIndex: 0,
                        explanation: "@keyframes permet de définir les étapes d'une animation. Elle est ensuite appliquée avec 'animation'."
                    },
                    {
                        question: "Quelle propriété permet d'appliquer une animation ?",
                        options: ["animation", "animate", "play", "run"],
                        correctIndex: 0,
                        explanation: "animation: nom 2s infinite; applique une animation définie avec @keyframes."
                    },
                    {
                        question: "Quelle propriété permet de contrôler la vitesse d'une animation ?",
                        options: ["animation-timing-function", "speed", "duration", "rate"],
                        correctIndex: 0,
                        explanation: "animation-timing-function (ease, linear, ease-in-out) contrôle l'accélération de l'animation."
                    },
                    {
                        question: "Quelle propriété permet de retarder le démarrage d'une animation ?",
                        options: ["animation-delay", "delay", "start-delay", "wait"],
                        correctIndex: 0,
                        explanation: "animation-delay: 1s; retarde le début de l'animation d'une seconde."
                    },
                    {
                        question: "Quelle propriété permet de définir la durée d'une animation ?",
                        options: ["animation-duration", "duration", "time", "length"],
                        correctIndex: 0,
                        explanation: "animation-duration: 2s; définit la durée totale de l'animation."
                    },
                    {
                        question: "Quelle propriété permet d'empêcher un élément de flotter ?",
                        options: ["clear", "float: none;", "Both", "stop-float"],
                        correctIndex: 2,
                        explanation: "clear: both; empêche un élément de se placer à côté d'un élément flottant. float: none; arrête le flottement."
                    },
                    {
                        question: "Quelle propriété permet de définir un dégradé radial ?",
                        options: ["background-image: radial-gradient()", "background: radial()", "gradient: radial", "radial: true"],
                        correctIndex: 0,
                        explanation: "radial-gradient() crée un dégradé circulaire ou elliptique à partir d'un point central."
                    },
                    {
                        question: "Quelle propriété permet de cacher un élément mais le garder dans le flux ?",
                        options: ["visibility: hidden;", "display: none;", "opacity: 0;", "hidden"],
                        correctIndex: 0,
                        explanation: "visibility: hidden; cache l'élément mais il occupe toujours de l'espace dans le document."
                    },
                    {
                        question: "Quelle propriété permet de définir la police en italique ?",
                        options: ["font-style: italic;", "font-variant: italic;", "style: italic;", "text-style: italic;"],
                        correctIndex: 0,
                        explanation: "font-style: italic; met le texte en italique. On peut aussi utiliser oblique."
                    },
                    {
                        question: "Quelle propriété permet de définir une police en gras ?",
                        options: ["font-weight", "font-bold", "bold", "text-bold"],
                        correctIndex: 0,
                        explanation: "font-weight: bold; ou font-weight: 700; permet de mettre le texte en gras."
                    },
                    {
                        question: "Quelle propriété permet de centrer un élément avec margin ?",
                        options: ["margin: 0 auto;", "margin: auto;", "margin: center;", "Les deux premières"],
                        correctIndex: 3,
                        explanation: "margin: 0 auto; ou margin: auto; centre un élément bloc horizontalement si sa largeur est définie."
                    },
                    {
                        question: "Quelle propriété permet de définir un fond fixe pendant le défilement ?",
                        options: ["background-attachment: fixed;", "background: fixed;", "attachment: fixed;", "scroll: none;"],
                        correctIndex: 0,
                        explanation: "background-attachment: fixed; fait que l'image de fond ne bouge pas lors du défilement de la page."
                    },
                    {
                        question: "Quelle propriété permet de définir la priorité d'une règle CSS ?",
                        options: ["!important", "priority", "override", "force"],
                        correctIndex: 0,
                        explanation: "!important donne une priorité absolue à une déclaration CSS, même si une autre règle est plus spécifique."
                    },
                    {
                        question: "Quelle propriété permet de définir l'espacement entre les mots ?",
                        options: ["word-spacing", "letter-spacing", "text-spacing", "spacing"],
                        correctIndex: 0,
                        explanation: "word-spacing contrôle l'espace entre les mots d'un texte."
                    },
                    {
                        question: "Quelle propriété permet de couper un mot long qui dépasse ?",
                        options: ["word-break: break-word;", "overflow-wrap: break-word;", "hyphens: auto;", "text-overflow: ellipsis;"],
                        correctIndex: 1,
                        explanation: "overflow-wrap: break-word; permet de casser un mot long pour éviter le débordement."
                    }
                ],
            java: [
                    {
                        question: "Comment déclare-t-on une variable constante (non modifiable) en Java ?",
                        options: ["const int x = 5;", "constant int x = 5;", "final int x = 5;", "static int x = 5;"],
                        correctIndex: 2,
                        explanation: "Le mot-clé final en Java est utilisé pour déclarer une constante. Une variable finale ne peut être assignée qu'une seule fois."
                    },
                    {
                        question: "Quelle est la sortie du code suivant : System.out.println(10 + 20 + 'Hello'); ?",
                        options: ["30Hello", "1020Hello", "Erreur", "Hello30"],
                        correctIndex: 0,
                        explanation: "L'opérateur + est évalué de gauche à droite. D'abord 10 + 20 = 30, puis 30 + 'Hello' = '30Hello' grâce à la concaténation de chaînes."
                    },
                    {
                        question: "Quelle structure de contrôle est utilisée pour exécuter un bloc de code parmi plusieurs alternatives ?",
                        options: ["if-else", "for", "while", "switch"],
                        correctIndex: 3,
                        explanation: "L'instruction switch permet de sélectionner l'un des nombreux blocs de code à exécuter, basé sur la valeur d'une variable ou expression."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour créer une instance d'une classe ?",
                        options: ["new", "class", "this", "instance"],
                        correctIndex: 0,
                        explanation: "Le mot-clé new est utilisé pour créer une nouvelle instance (objet) d'une classe."
                    },
                    {
                        question: "Quel type de données est utilisé pour stocker des valeurs true/false ?",
                        options: ["boolean", "int", "String", "float"],
                        correctIndex: 0,
                        explanation: "Le type boolean en Java est utilisé pour stocker des valeurs true (vrai) ou false (faux)."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour définir une méthode qui appartient à la classe et non à l'objet ?",
                        options: ["static", "final", "void", "this"],
                        correctIndex: 0,
                        explanation: "Le mot-clé static permet de définir des méthodes ou attributs appartenant à la classe elle-même, pas aux instances."
                    },
                    {
                        question: "Quelle méthode est appelée automatiquement lorsqu'un objet est créé ?",
                        options: ["main()", "init()", "constructor()", "new()"],
                        correctIndex: 2,
                        explanation: "Le constructeur est une méthode spéciale du même nom que la classe, appelée automatiquement à la création d'un objet avec 'new'."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour hériter d'une classe ?",
                        options: ["implements", "extends", "inherits", "super"],
                        correctIndex: 1,
                        explanation: "Le mot-clé extends permet à une classe d'hériter d'une autre classe. Ex: class Enfant extends Parent {}"
                    },
                    {
                        question: "Quel mot-clé permet d'accéder à l'objet courant dans une méthode ?",
                        options: ["this", "self", "current", "object"],
                        correctIndex: 0,
                        explanation: "Le mot-clé this fait référence à l'objet courant. Utile pour distinguer les paramètres des attributs."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour implémenter une interface ?",
                        options: ["extends", "implements", "uses", "interface"],
                        correctIndex: 1,
                        explanation: "Le mot-clé implements est utilisé pour implémenter une ou plusieurs interfaces. Une classe peut en implémenter plusieurs."
                    },
                    {
                        question: "Quel est le nom du fichier source Java ?",
                        options: ["nomDeClasse.java", "Main.java", "program.java", "class.java"],
                        correctIndex: 0,
                        explanation: "En Java, le fichier source doit porter le nom de la classe publique qu'il contient, avec l'extension .java."
                    },
                    {
                        question: "Quelle est la méthode principale d'un programme Java ?",
                        options: ["start()", "main()", "init()", "run()"],
                        correctIndex: 1,
                        explanation: "La méthode publique statique void main(String[] args) est le point d'entrée d'un programme Java."
                    },
                    {
                        question: "Quel type de données stocke un caractère unique ?",
                        options: ["char", "string", "byte", "int"],
                        correctIndex: 0,
                        explanation: "Le type char stocke un seul caractère Unicode, entre apostrophes : 'A'."
                    },
                    {
                        question: "Quelle instruction permet de sortir d'une boucle ?",
                        options: ["break", "exit", "return", "stop"],
                        correctIndex: 0,
                        explanation: "break termine immédiatement la boucle ou le switch dans lequel il se trouve."
                    },
                    {
                        question: "Quelle instruction passe à l'itération suivante d'une boucle ?",
                        options: ["continue", "next", "skip", "pass"],
                        correctIndex: 0,
                        explanation: "continue passe directement à l'itération suivante de la boucle, en sautant le reste du code restant."
                    },
                    {
                        question: "Quel mot-clé empêche une méthode d'être redéfinie dans une sous-classe ?",
                        options: ["final", "static", "private", "sealed"],
                        correctIndex: 0,
                        explanation: "Une méthode déclarée final ne peut pas être redéfinie (overriden) dans une classe enfant."
                    },
                    {
                        question: "Quel mot-clé rend une méthode accessible uniquement dans la même classe ?",
                        options: ["private", "protected", "internal", "hidden"],
                        correctIndex: 0,
                        explanation: "private limite l'accès à la classe elle-même. protected permet l'accès aux sous-classes et au package."
                    },
                    {
                        question: "Quel mot-clé permet d'appeler le constructeur de la classe parente ?",
                        options: ["super", "this", "parent", "extends"],
                        correctIndex: 0,
                        explanation: "super() appelle le constructeur de la classe parente. Doit être la première instruction du constructeur enfant."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour déclarer une classe abstraite ?",
                        options: ["abstract", "virtual", "interface", "partial"],
                        correctIndex: 0,
                        explanation: "Une classe déclarée abstract ne peut pas être instanciée. Elle peut contenir des méthodes abstraites (sans corps)."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour déclarer une méthode abstraite ?",
                        options: ["abstract", "virtual", "method", "function"],
                        correctIndex: 0,
                        explanation: "Une méthode abstraite est déclarée avec abstract et n'a pas de corps. Elle doit être implémentée par les classes concrètes."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour capturer une exception ?",
                        options: ["catch", "try", "throw", "finally"],
                        correctIndex: 0,
                        explanation: "Le bloc catch(Exception e) {} permet de gérer une exception levée dans le bloc try."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour lever une exception ?",
                        options: ["throw", "throws", "raise", "error"],
                        correctIndex: 0,
                        explanation: "throw new Exception('message'); permet de lever (lancer) une exception manuellement."
                    },
                    {
                        question: "Quel mot-clé déclare que la méthode peut lever une exception ?",
                        options: ["throws", "throw", "exception", "raises"],
                        correctIndex: 0,
                        explanation: "throws dans la signature de méthode indique que celle-ci peut lever une exception vérifiée (checked exception)."
                    },
                    {
                        question: "Quel type de données est utilisé pour stocker du texte ?",
                        options: ["String", "char[]", "Text", "StringBuilder"],
                        correctIndex: 0,
                        explanation: "String est la classe standard pour manipuler du texte en Java. Elle est immuable (immutable)."
                    },
                    {
                        question: "Quelle est la valeur par défaut d'un attribut boolean ?",
                        options: ["false", "true", "null", "0"],
                        correctIndex: 0,
                        explanation: "Les attributs de type boolean sont initialisés à false par défaut si non explicitement définis."
                    },
                    {
                        question: "Quelle est la valeur par défaut d'un attribut objet ?",
                        options: ["null", "new Object()", "undefined", "0"],
                        correctIndex: 0,
                        explanation: "Tous les objets (String, classes, etc.) ont null comme valeur par défaut si non initialisés."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour créer une constante de classe ?",
                        options: ["static final", "const", "final", "static"],
                        correctIndex: 0,
                        explanation: "static final est utilisé pour les constantes de classe (ex: public static final double PI = 3.14;)."
                    },
                    {
                        question: "Quelle interface doit implémenter une classe pour être triée avec Collections.sort() ?",
                        options: ["Comparable", "Comparator", "Sortable", "Orderable"],
                        correctIndex: 0,
                        explanation: "Comparable permet à une classe de définir son ordre naturel via la méthode compareTo()."
                    },
                    {
                        question: "Quelle collection ne permet pas de doublons ?",
                        options: ["Set", "List", "Map", "Queue"],
                        correctIndex: 0,
                        explanation: "Set (comme HashSet) garantit que chaque élément est unique. List permet les doublons."
                    },
                    {
                        question: "Quelle collection stocke des paires clé-valeur ?",
                        options: ["Map", "List", "Set", "Array"],
                        correctIndex: 0,
                        explanation: "Map (comme HashMap) stocke des associations clé → valeur. On récupère une valeur via sa clé."
                    },
                    {
                        question: "Quelle est la classe mère de toutes les classes en Java ?",
                        options: ["Object", "Class", "Super", "Parent"],
                        correctIndex: 0,
                        explanation: "Toutes les classes en Java héritent directement ou indirectement de la classe Object."
                    },
                    {
                        question: "Quelle méthode retourne une représentation en chaîne d'un objet ?",
                        options: ["toString()", "string()", "toText()", "print()"],
                        correctIndex: 0,
                        explanation: "La méthode toString() est appelée automatiquement lorsqu'on imprime un objet. Il est recommandé de la redéfinir."
                    },
                    {
                        question: "Quelle méthode compare deux objets pour l'égalité ?",
                        options: ["equals()", "==", "compare()", "isEqual()"],
                        correctIndex: 0,
                        explanation: "equals() compare la valeur/logique des objets. == compare les références (adresse mémoire)."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour définir une interface ?",
                        options: ["interface", "abstract class", "protocol", "contract"],
                        correctIndex: 0,
                        explanation: "interface définit un contrat que les classes implémentant doivent respecter. Toutes les méthodes sont publiques et abstraites par défaut."
                    },
                    {
                        question: "Quel mot-clé permet d'accéder à un membre d'une classe sans instance ?",
                        options: ["static", "final", "public", "this"],
                        correctIndex: 0,
                        explanation: "static permet d'accéder à une méthode ou un attribut sans créer d'objet. Ex: Math.sqrt()."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour définir un bloc de code exécuté quoi qu'il arrive ?",
                        options: ["finally", "catch", "ensure", "always"],
                        correctIndex: 0,
                        explanation: "finally {} est exécuté après try et catch, même en cas d'exception ou de return. Utile pour libérer des ressources."
                    },
                    {
                        question: "Quelle est la portée d'une variable déclarée dans une méthode ?",
                        options: ["locale", "globale", "statique", "champ"],
                        correctIndex: 0,
                        explanation: "Une variable déclarée dans une méthode est locale : elle n'existe que pendant l'exécution de la méthode."
                    },
                    {
                        question: "Quel mot-clé permet de définir une classe imbriquée ?",
                        options: ["inner", "nested", "class", "static"],
                        correctIndex: 2,
                        explanation: "En Java, on peut déclarer une classe à l'intérieur d'une autre. On parle de classe imbriquée (nested class)."
                    },
                    {
                        question: "Quelle est la complexité d'un accès à un élément dans un tableau ?",
                        options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
                        correctIndex: 0,
                        explanation: "L'accès à un élément par index dans un tableau est en temps constant O(1), car basé sur l'adresse mémoire."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour éviter qu'une classe soit héritée ?",
                        options: ["final", "sealed", "private", "static"],
                        correctIndex: 0,
                        explanation: "Une classe déclarée final ne peut pas être étendue par une sous-classe."
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println(5 == 5.0); ?",
                        options: ["true", "false", "erreur de compilation", "0"],
                        correctIndex: 0,
                        explanation: "Java convertit automatiquement les types numériques. 5 (int) est égal à 5.0 (double)."
                    },
                    {
                        question: "Quelle méthode permet de copier un tableau ?",
                        options: ["System.arraycopy()", "array.copy()", "Arrays.copy()", "clone()"],
                        correctIndex: 0,
                        explanation: "System.arraycopy() est une méthode native efficace pour copier des tableaux. Arrays.copyOf() est aussi courant."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour gérer une ressource automatiquement (fermeture) ?",
                        options: ["try-with-resources", "finally", "close()", "using"],
                        correctIndex: 0,
                        explanation: "try-with-resources ferme automatiquement les ressources implémentant AutoCloseable (fichiers, connexions, etc)."
                    },
                    {
                        question: "Quel mot-clé permet de définir une méthode générique ?",
                        options: ["<T>", "generic", "template", "typeof"],
                        correctIndex: 0,
                        explanation: "Les méthodes génériques utilisent <T> (ou <E>, <K,V>) pour indiquer un type paramétré, assurant la sécurité de type."
                    },
                    {
                        question: "Quelle interface est utilisée pour parcourir une collection ?",
                        options: ["Iterator", "Iterable", "Enumeration", "Stream"],
                        correctIndex: 0,
                        explanation: "Iterator permet de parcourir une collection élément par élément avec hasNext() et next()."
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println('a' + 'b'); ?",
                        options: ["195", "ab", "a+b", "erreur"],
                        correctIndex: 0,
                        explanation: "En Java, 'a' et 'b' sont des char (codes ASCII 97 et 98). Le + fait une addition : 97 + 98 = 195."
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println(\"a\" + \"b\"); ?",
                        options: ["ab", "a+b", "\"ab\"", "erreur"],
                        correctIndex: 0,
                        explanation: "Avec des chaînes (String), le + concatène. \"a\" + \"b\" donne \"ab\"."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour définir un bloc synchronisé ?",
                        options: ["synchronized", "atomic", "threadsafe", "lock"],
                        correctIndex: 0,
                        explanation: "synchronized garantit qu'un seul thread à la fois peut exécuter un bloc ou une méthode."
                    },
                    {
                        question: "Quel mot-clé indique qu'une variable peut être modifiée par un autre thread ?",
                        options: ["volatile", "synchronized", "atomic", "transient"],
                        correctIndex: 0,
                        explanation: "volatile garantit que la valeur est toujours lue depuis la mémoire principale, pas depuis un cache local du thread."
                    },
                    {
                        question: "Quel mot-clé exclut un champ de la sérialisation ?",
                        options: ["transient", "static", "volatile", "final"],
                        correctIndex: 0,
                        explanation: "transient empêche un champ d'être sérialisé. Il sera ignoré lors de l'écriture/lecture dans un fichier ou réseau."
                    },
                    {
                        question: "Quel est le package par défaut importé dans chaque classe Java ?",
                        options: ["java.lang", "java.util", "java.io", "java.base"],
                        correctIndex: 0,
                        explanation: "Le package java.lang est importé automatiquement. Il contient String, Object, System, etc."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour définir une classe anonyme ?",
                        options: ["new", "anonymous", "lambda", "class"],
                        correctIndex: 0,
                        explanation: "new Interface() { ... } permet de créer une classe anonyme implémentant une interface ou étendant une classe."
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println(10 / 3); ?",
                        options: ["3", "3.33", "3.0", "erreur"],
                        correctIndex: 0,
                        explanation: "En Java, la division entre deux entiers donne un entier (troncature). 10 / 3 = 3."
                    },
                    {
                        question: "Quel mot-clé permet de définir une constante dans une interface ?",
                        options: ["static final", "final", "const", "public"],
                        correctIndex: 0,
                        explanation: "Dans une interface, les champs sont implicitement public static final. Pas besoin de les déclarer."
                    },
                    {
                        question: "Quelle méthode est appelée avant la destruction d'un objet ?",
                        options: ["finalize()", "destroy()", "close()", "dispose()"],
                        correctIndex: 0,
                        explanation: "finalize() est appelée par le garbage collector avant la libération de la mémoire. Dépréciée depuis Java 9."
                    },
                    {
                        question: "Quel mot-clé permet de définir un type énuméré ?",
                        options: ["enum", "enumeration", "enum class", "type"],
                        correctIndex: 0,
                        explanation: "enum permet de définir un type énuméré. Ex: enum Couleur { ROUGE, VERT, BLEU; }"
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println(new String(\"hello\") == new String(\"hello\")); ?",
                        options: ["false", "true", "erreur", "hello"],
                        correctIndex: 0,
                        explanation: "== compare les références. Deux objets String différents, même contenu, ont des références différentes."
                    },
                    {
                        question: "Quel mot-clé permet de créer une référence constante à un objet ?",
                        options: ["final", "const", "immutable", "readonly"],
                        correctIndex: 0,
                        explanation: "final empêche de réaffecter la référence, mais ne rend pas l'objet lui-même immuable."
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println(\"hello\".charAt(0)); ?",
                        options: ["h", "e", "H", "erreur"],
                        correctIndex: 0,
                        explanation: "charAt(0) retourne le premier caractère de la chaîne. Les indices commencent à 0."
                    },
                    {
                        question: "Quel mot-clé permet d'importer toutes les classes d'un package ?",
                        options: ["import package.*;", "import package.all;", "include package;", "using package;"],
                        correctIndex: 0,
                        explanation: "import java.util.*; importe toutes les classes du package java.util (mais pas les sous-packages)."
                    },
                    {
                        question: "Quel mot-clé permet de définir une méthode sans corps dans une classe abstraite ?",
                        options: ["abstract", "virtual", "override", "empty"],
                        correctIndex: 0,
                        explanation: "Une méthode abstraite est déclarée avec abstract et sans corps (pas d'accolades)."
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println(1 << 2); ?",
                        options: ["4", "2", "1", "3"],
                        correctIndex: 0,
                        explanation: "1 << 2 décale le bit 1 de deux positions vers la gauche : 0001 → 0100 = 4."
                    },
                    {
                        question: "Quel mot-clé permet de définir un bloc de code exécuté en cas d'exception ?",
                        options: ["catch", "try", "finally", "throw"],
                        correctIndex: 0,
                        explanation: "catch(Exception e) {} contient le code qui gère l'exception levée dans le bloc try."
                    },
                    {
                        question: "Quel mot-clé permet de définir une méthode qui peut être redéfinie ?",
                        options: ["Aucun (par défaut)", "virtual", "override", "redef"],
                        correctIndex: 0,
                        explanation: "En Java, les méthodes non finales ni static ni private peuvent être redéfinies (overridden) par défaut."
                    },
                    {
                        question: "Quel mot-clé permet d'accéder à un membre de la classe parente ?",
                        options: ["super", "this", "parent", "extends"],
                        correctIndex: 0,
                        explanation: "super.methode() appelle une méthode de la classe parente. Utile quand elle est redéfinie."
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println(Math.max(5, 3)); ?",
                        options: ["5", "3", "erreur", "8"],
                        correctIndex: 0,
                        explanation: "Math.max(a, b) retourne le plus grand des deux nombres."
                    },
                    {
                        question: "Quelle méthode permet de convertir une chaîne en majuscules ?",
                        options: ["toUpperCase()", "toUpper()", "upper()", "capital()"],
                        correctIndex: 0,
                        explanation: "toUpperCase() retourne une nouvelle chaîne avec tous les caractères en majuscules."
                    },
                    {
                        question: "Quelle méthode permet de vérifier si une chaîne commence par un préfixe ?",
                        options: ["startsWith()", "beginsWith()", "hasPrefix()", "match()"],
                        correctIndex: 0,
                        explanation: "startsWith(\"pre\") retourne true si la chaîne commence par \"pre\"."
                    },
                    {
                        question: "Quelle méthode permet de diviser une chaîne selon un délimiteur ?",
                        options: ["split()", "divide()", "tokenize()", "parse()"],
                        correctIndex: 0,
                        explanation: "split(\"\\s+\") divise la chaîne selon une expression régulière (ex: espaces)."
                    },
                    {
                        question: "Quelle méthode permet de supprimer les espaces en début et fin de chaîne ?",
                        options: ["trim()", "strip()", "clean()", "removeSpaces()"],
                        correctIndex: 0,
                        explanation: "trim() supprime les espaces (ASCII < 32) en début et fin de chaîne."
                    },
                    {
                        question: "Quelle méthode permet de vérifier si une chaîne est vide ?",
                        options: ["isEmpty()", "length() == 0", "Les deux", "isNull()"],
                        correctIndex: 2,
                        explanation: "Les deux sont valides. isEmpty() est plus lisible que length() == 0."
                    },
                    {
                        question: "Quel mot-clé permet de définir un type générique pour une classe ?",
                        options: ["<T>", "generic", "template", "typeof"],
                        correctIndex: 0,
                        explanation: "class MaClasse<T> {} permet de créer une classe générique utilisable avec n'importe quel type."
                    },
                    {
                        question: "Quelle est la sortie de : System.out.println(\"hello\".length()); ?",
                        options: ["5", "6", "hello", "erreur"],
                        correctIndex: 0,
                        explanation: "length() retourne le nombre de caractères dans la chaîne. \"hello\" a 5 lettres."
                    },
                    {
                        question: "Quelle méthode permet d'accéder à un caractère spécifique dans une chaîne ?",
                        options: ["charAt()", "getChar()", "characterAt()", "index()"],
                        correctIndex: 0,
                        explanation: "charAt(i) retourne le caractère à l'indice i (0-based)."
                    }
                ],
            poo: [
                    {
                        question: "Quel principe de la POO permet de cacher les détails d'implémentation et de n'exposer que les fonctionnalités essentielles ?",
                        options: ["L'héritage", "Le polymorphisme", "L'encapsulation", "L'abstraction"],
                        correctIndex: 2,
                        explanation: "L'encapsulation est le mécanisme qui rassemble les données et les méthodes dans une classe et restreint l'accès direct à certains composants via des modificateurs comme private."
                    },
                    {
                        question: "En Java, quel mot-clé est utilisé pour créer une classe enfant (héritage) ?",
                        options: ["implements", "super", "inherits", "extends"],
                        correctIndex: 3,
                        explanation: "Le mot-clé extends est utilisé pour créer une classe qui hérite d'une autre classe (une sous-classe qui étend une superclasse)."
                    },
                    {
                        question: "Qu'est-ce qu'une méthode abstraite ?",
                        options: [
                            "Une méthode qui ne fait rien.",
                            "Une méthode déclarée sans corps (sans implémentation) dans une classe abstraite.",
                            "Une méthode avec le mot-clé static.",
                            "Une méthode qui ne peut pas être redéfinie."
                        ],
                        correctIndex: 1,
                        explanation: "Une méthode abstraite est déclarée sans implémentation (sans corps), avec le mot-clé abstract, et doit être implémentée par toute classe concrète qui étend la classe abstraite."
                    },
                    {
                        question: "Quel concept permet à une classe d'avoir plusieurs méthodes avec le même nom mais des paramètres différents ?",
                        options: ["L'override", "La surcharge", "L'héritage", "L'encapsulation"],
                        correctIndex: 1,
                        explanation: "La surcharge (overloading) permet à une classe d'avoir plusieurs méthodes avec le même nom mais des paramètres différents (type, nombre ou ordre)."
                    },
                    {
                        question: "Quel principe permet de traiter des objets de différentes classes de manière uniforme ?",
                        options: ["L'encapsulation", "Le polymorphisme", "L'abstraction", "L'héritage"],
                        correctIndex: 1,
                        explanation: "Le polymorphisme permet à des objets de différentes classes d'être traités comme des objets d'une classe commune, généralement via une interface ou une classe parente."
                    },
                    {
                        question: "Quel principe de la POO permet à une classe de réutiliser le code d'une autre classe ?",
                        options: ["L'encapsulation", "L'abstraction", "L'héritage", "Le polymorphisme"],
                        correctIndex: 2,
                        explanation: "L'héritage permet à une classe (enfant) de réutiliser les attributs et méthodes d'une autre classe (parent), favorisant la réutilisation du code."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour redéfinir une méthode héritée dans une sous-classe ?",
                        options: ["override", "redefine", "new", "extends"],
                        correctIndex: 0,
                        explanation: "En Java, bien qu'il n'y ait pas de mot-clé 'override', on parle de override (redéfinition) quand une méthode est redéfinie dans une sous-classe avec la même signature."
                    },
                    {
                        question: "Quel type de classe ne peut pas être instanciée directement ?",
                        options: ["Une classe abstraite", "Une classe finale", "Une classe statique", "Une classe privée"],
                        correctIndex: 0,
                        explanation: "Une classe abstraite ne peut pas être instanciée. Elle sert de modèle pour d'autres classes qui l'étendent."
                    },
                    {
                        question: "Quel est le but de l'abstraction en POO ?",
                        options: [
                            "Cacher les données sensibles",
                            "Réduire la complexité en masquant les détails internes",
                            "Permettre l'héritage multiple",
                            "Accélérer l'exécution"
                        ],
                        correctIndex: 1,
                        explanation: "L'abstraction consiste à masquer les détails complexes d'implémentation et à exposer seulement les fonctionnalités essentielles à l'utilisateur."
                    },
                    {
                        question: "Quel concept POO est illustré par une classe 'Véhicule' et ses sous-classes 'Voiture' et 'Moto' ?",
                        options: ["Encapsulation", "Héritage", "Polymorphisme", "Surcharge"],
                        correctIndex: 1,
                        explanation: "L'héritage permet de créer une hiérarchie de classes. 'Voiture' et 'Moto' héritent des propriétés et méthodes de 'Véhicule'."
                    },
                    {
                        question: "Quelle est la différence entre l'encapsulation et l'abstraction ?",
                        options: [
                            "L'encapsulation cache les données, l'abstraction cache le comportement",
                            "Aucune différence",
                            "L'encapsulation est pour les méthodes, l'abstraction pour les classes",
                            "L'encapsulation protège les données, l'abstraction simplifie la complexité"
                        ],
                        correctIndex: 3,
                        explanation: "L'encapsulation protège les données via des accesseurs (getters/setters). L'abstraction masque les détails d'implémentation pour simplifier l'utilisation."
                    },
                    {
                        question: "Quel mot-clé permet d'accéder aux membres d'une classe parente dans une sous-classe ?",
                        options: ["super", "this", "parent", "extends"],
                        correctIndex: 0,
                        explanation: "Le mot-clé super permet d'appeler le constructeur, les méthodes ou les attributs de la classe parente depuis la sous-classe."
                    },
                    {
                        question: "Quelle est la portée d'un attribut déclaré 'private' ?",
                        options: ["Classe uniquement", "Package", "Sous-classes", "Tout le projet"],
                        correctIndex: 0,
                        explanation: "Un attribut private n'est accessible que depuis la classe dans laquelle il est déclaré."
                    },
                    {
                        question: "Quel concept permet à une méthode d'avoir un comportement différent selon l'objet qui l'appelle ?",
                        options: ["Surcharge", "Redéfinition", "Polymorphisme", "Héritage"],
                        correctIndex: 2,
                        explanation: "Le polymorphisme permet à une méthode d'avoir des implémentations différentes selon le type réel de l'objet, même si elle est appelée via une référence parente."
                    },
                    {
                        question: "Quel mot-clé empêche une classe d'être héritée ?",
                        options: ["final", "static", "private", "sealed"],
                        correctIndex: 0,
                        explanation: "Une classe déclarée final ne peut pas être étendue par une sous-classe."
                    },
                    {
                        question: "Quelle est la bonne définition d'un objet en POO ?",
                        options: [
                            "Un modèle de classe",
                            "Une instance d'une classe",
                            "Un type de données primitif",
                            "Un fichier source"
                        ],
                        correctIndex: 1,
                        explanation: "Un objet est une instance concrète d'une classe, créée avec le mot-clé 'new'."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour définir une interface en Java ?",
                        options: ["interface", "abstract", "class", "implements"],
                        correctIndex: 0,
                        explanation: "Le mot-clé interface définit un contrat que les classes implémentant doivent respecter. Toutes les méthodes sont publiques et abstraites par défaut."
                    },
                    {
                        question: "Quel est le rôle d'un constructeur ?",
                        options: [
                            "Détruire un objet",
                            "Initialiser un objet lors de sa création",
                            "Appeler une méthode statique",
                            "Retourner une valeur"
                        ],
                        correctIndex: 1,
                        explanation: "Le constructeur est appelé lors de la création d'un objet avec 'new'. Il permet d'initialiser les attributs de l'objet."
                    },
                    {
                        question: "Quel principe POO est violé si un attribut public est directement modifié sans contrôle ?",
                        options: ["Héritage", "Encapsulation", "Polymorphisme", "Abstraction"],
                        correctIndex: 1,
                        explanation: "L'encapsulation est violée si les données internes d'un objet sont accessibles/modifiables directement. On doit utiliser des getters/setters."
                    },
                    {
                        question: "Quel mot-clé permet à une classe d'implémenter une interface ?",
                        options: ["extends", "implements", "uses", "inherits"],
                        correctIndex: 1,
                        explanation: "Le mot-clé implements est utilisé pour qu'une classe respecte le contrat défini par une ou plusieurs interfaces."
                    },
                    {
                        question: "Quelle est la différence entre une classe et un objet ?",
                        options: [
                            "Il n'y a pas de différence",
                            "Une classe est un modèle, un objet est une instance",
                            "Un objet est un modèle, une classe est une instance",
                            "Une classe est statique, un objet est dynamique"
                        ],
                        correctIndex: 1,
                        explanation: "Une classe est un plan ou modèle. Un objet est une réalisation concrète de ce plan, occupant de la mémoire."
                    },
                    {
                        question: "Quel concept permet à une méthode de se comporter différemment selon le type de l'objet ?",
                        options: ["Surcharge", "Redéfinition", "Polymorphisme", "Encapsulation"],
                        correctIndex: 2,
                        explanation: "Le polymorphisme dynamique (via override) permet à une méthode d'avoir un comportement spécifique selon le type réel de l'objet à l'exécution."
                    },
                    {
                        question: "Quel type de méthode peut être redéfinie dans une sous-classe ?",
                        options: ["final", "static", "private", "protected ou public non final"],
                        correctIndex: 3,
                        explanation: "Seules les méthodes non déclarées final, static ou private peuvent être redéfinies (overridden) dans une sous-classe."
                    },
                    {
                        question: "Quel est le but de l'héritage multiple en POO ?",
                        options: [
                            "Permettre à une classe d'hériter de plusieurs classes",
                            "Permettre à une classe d'implémenter plusieurs interfaces",
                            "Permettre à une méthode d'avoir plusieurs signatures",
                            "Non supporté en Java"
                        ],
                        correctIndex: 1,
                        explanation: "Java ne supporte pas l'héritage multiple de classes, mais une classe peut implémenter plusieurs interfaces."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour empêcher la redéfinition d'une méthode ?",
                        options: ["final", "static", "private", "sealed"],
                        correctIndex: 0,
                        explanation: "Une méthode déclarée final ne peut pas être redéfinie dans une sous-classe."
                    },
                    {
                        question: "Quel est le rôle d'un getter en POO ?",
                        options: [
                            "Modifier une valeur",
                            "Lire la valeur d'un attribut privé",
                            "Créer un objet",
                            "Détruire un objet"
                        ],
                        correctIndex: 1,
                        explanation: "Un getter (ex: getNom()) permet d'accéder à la valeur d'un attribut privé de manière contrôlée."
                    },
                    {
                        question: "Quel est le rôle d'un setter en POO ?",
                        options: [
                            "Lire une valeur",
                            "Initialiser un objet",
                            "Modifier la valeur d'un attribut privé",
                            "Appeler une méthode"
                        ],
                        correctIndex: 2,
                        explanation: "Un setter (ex: setNom(String nom)) permet de modifier un attribut privé, souvent avec validation."
                    },
                    {
                        question: "Quelle est la sortie attendue d'un toString() bien redéfini ?",
                        options: [
                            "Une erreur",
                            "L'adresse mémoire",
                            "Une représentation lisible de l'objet",
                            "null"
                        ],
                        correctIndex: 2,
                        explanation: "La méthode toString() doit retourner une chaîne descriptive de l'objet, utile pour le débogage et l'affichage."
                    },
                    {
                        question: "Quel concept POO est illustré par une méthode 'dessiner()' dans des classes 'Cercle', 'Carré' et 'Triangle' ?",
                        options: ["Encapsulation", "Héritage", "Polymorphisme", "Surcharge"],
                        correctIndex: 2,
                        explanation: "Le polymorphisme permet à chaque forme de redéfinir la méthode 'dessiner()' avec un comportement spécifique, tout en étant appelée de manière uniforme."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour appeler un constructeur de la même classe ?",
                        options: ["this()", "super()", "new()", "call()"],
                        correctIndex: 0,
                        explanation: "this() permet d'appeler un autre constructeur de la même classe (constructeur chaîné). Doit être la première instruction."
                    },
                    {
                        question: "Quel est le principal avantage de l'interface par rapport à la classe abstraite ?",
                        options: [
                            "Permet l'héritage multiple",
                            "Peut contenir du code",
                            "Est plus rapide",
                            "N'existe pas en Java"
                        ],
                        correctIndex: 0,
                        explanation: "Une classe peut implémenter plusieurs interfaces, ce qui permet une forme d'héritage multiple en Java."
                    },
                    {
                        question: "Quel principe POO est appliqué lorsqu'on utilise une variable de type 'List' pour référencer un 'ArrayList' ?",
                        options: ["Encapsulation", "Polymorphisme", "Abstraction", "Héritage"],
                        correctIndex: 1,
                        explanation: "C'est du polymorphisme : on utilise une référence de type parent (List) pour pointer vers un objet concret (ArrayList)."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour définir une constante dans une classe ?",
                        options: ["final", "const", "static", "static final"],
                        correctIndex: 3,
                        explanation: "static final est utilisé pour les constantes de classe (ex: public static final double PI = 3.14;)."
                    },
                    {
                        question: "Quel est le nom du processus de création d'un objet ?",
                        options: ["Instantiation", "Compilation", "Exécution", "Déclaration"],
                        correctIndex: 0,
                        explanation: "L'instantiation est le processus de création d'un objet à partir d'une classe, via le mot-clé 'new'."
                    },
                    {
                        question: "Quel concept POO permet de regrouper des données et des méthodes liées ?",
                        options: ["Encapsulation", "Héritage", "Polymorphisme", "Abstraction"],
                        correctIndex: 0,
                        explanation: "L'encapsulation permet de regrouper données (attributs) et comportements (méthodes) dans une même unité : la classe."
                    },
                    {
                        question: "Quel est le but de la redéfinition de la méthode equals() ?",
                        options: [
                            "Comparer les références",
                            "Comparer les valeurs/logique des objets",
                            "Afficher l'objet",
                            "Calculer un hash"
                        ],
                        correctIndex: 1,
                        explanation: "equals() doit être redéfini pour comparer la logique métier des objets (ex: mêmes attributs), pas leurs références."
                    },
                    {
                        question: "Quel mot-clé permet d'accéder à un attribut de classe (statique) ?",
                        options: ["nomClasse.attribut", "this.attribut", "super.attribut", "instance.attribut"],
                        correctIndex: 0,
                        explanation: "Un attribut statique est accessible via le nom de la classe : MaClasse.compteur."
                    },
                    {
                        question: "Quel est le rôle d'une classe utilitaire (utility class) en POO ?",
                        options: [
                            "Stocke des objets",
                            "Contient uniquement des méthodes statiques",
                            "Est instanciée plusieurs fois",
                            "Hérite de toutes les classes"
                        ],
                        correctIndex: 1,
                        explanation: "Une classe utilitaire (ex: Math, Arrays) contient uniquement des méthodes statiques et n'est pas instanciée."
                    },
                    {
                        question: "Quel concept POO est illustré par une méthode 'payer()' dans 'PaiementCarte' et 'PaiementPayPal' ?",
                        options: ["Encapsulation", "Polymorphisme", "Héritage", "Surcharge"],
                        correctIndex: 1,
                        explanation: "Le polymorphisme permet à chaque méthode 'payer()' d'avoir une implémentation différente selon le moyen de paiement."
                    },
                    {
                        question: "Quel est le but de l'agrégation en POO ?",
                        options: [
                            "Créer une relation 'tout-partie' forte",
                            "Créer une relation 'tout-partie' faible (composition faible)",
                            "Remplacer l'héritage",
                            "Cacher les données"
                        ],
                        correctIndex: 1,
                        explanation: "L'agrégation est une association faible où la partie peut exister indépendamment du tout (ex: Étudiant dans Université)."
                    },
                    {
                        question: "Quel est le but de la composition en POO ?",
                        options: [
                            "Relation faible",
                            "Relation forte : la partie ne peut exister sans le tout",
                            "Remplacer les classes",
                            "Optimiser la mémoire"
                        ],
                        correctIndex: 1,
                        explanation: "Dans la composition, la partie est détruite avec le tout (ex: Moteur dans Voiture)."
                    },
                    {
                        question: "Quel mot-clé est utilisé pour déclarer une méthode qui doit être implémentée par les sous-classes ?",
                        options: ["abstract", "final", "static", "virtual"],
                        correctIndex: 0,
                        explanation: "Une méthode abstraite (abstract) n'a pas de corps et doit être implémentée par les classes concrètes."
                    },
                    {
                        question: "Quel est le principal avantage de la POO ?",
                        options: [
                            "Exécution plus rapide",
                            "Code plus modulaire, réutilisable et maintenable",
                            "Moins de mémoire utilisée",
                            "Simplification de la syntaxe"
                        ],
                        correctIndex: 1,
                        explanation: "La POO favorise la modularité, la réutilisation (héritage), et la maintenance (encapsulation, abstraction)."
                    },
                    {
                        question: "Quel concept POO est illustré par une méthode 'afficherAide()' dans une interface 'Aide' ?",
                        options: ["Encapsulation", "Abstraction", "Polymorphisme", "Les trois"],
                        correctIndex: 3,
                        explanation: "L'interface 'Aide' abstrait le comportement, chaque classe l'implémente (polymorphisme), et protège les détails (encapsulation)."
                    },
                    {
                        question: "Quel est le rôle d'un destructeur en POO ?",
                        options: [
                            "Créer un objet",
                            "Libérer des ressources avant destruction",
                            "Appeler finalize()",
                            "Java n'a pas de destructeur"
                        ],
                        correctIndex: 3,
                        explanation: "Java n'a pas de destructeur comme en C++. Le garbage collector gère la mémoire. finalize() est déprécié."
                    },
                    {
                        question: "Quel mot-clé permet de définir une méthode qui existe dans toutes les classes ?",
                        options: ["Object", "System", "String", "Aucun, c'est implicite"],
                        correctIndex: 3,
                        explanation: "Toutes les classes héritent de Object, donc elles ont toutes toString(), equals(), hashCode(), etc."
                    },
                    {
                        question: "Quel concept POO permet de définir des règles sans implémentation ?",
                        options: ["Classe abstraite", "Interface", "Les deux", "Aucun"],
                        correctIndex: 2,
                        explanation: "Les deux permettent de définir des contrats. L'interface est plus pure (Java 8+ permet des méthodes par défaut)."
                    },
                    {
                        question: "Quel est le but de la visibilité 'protected' ?",
                        options: [
                            "Accès uniquement dans la classe",
                            "Accès dans la classe et les sous-classes",
                            "Accès dans tout le package",
                            "Accès dans la classe, le package et les sous-classes"
                        ],
                        correctIndex: 3,
                        explanation: "protected permet l'accès dans la même classe, le même package, et les sous-classes (même dans un autre package)."
                    },
                    {
                        question: "Quel concept POO est illustré par une méthode 'calculerSalaire()' dans 'Employe' et 'Manager' ?",
                        options: ["Surcharge", "Redéfinition", "Polymorphisme", "Les deux derniers"],
                        correctIndex: 3,
                        explanation: "Redéfinition (override) et polymorphisme : comportement différent selon le type réel de l'objet."
                    },
                    {
                        question: "Quel est le rôle d'une classe de base abstraite ?",
                        options: [
                            "Être instanciée",
                            "Fournir un comportement commun à toutes les sous-classes",
                            "Remplacer les interfaces",
                            "Être finale"
                        ],
                        correctIndex: 1,
                        explanation: "Une classe abstraite de base fournit du code commun et des méthodes abstraites que les enfants doivent implémenter."
                    },
                    {
                        question: "Quel mot-clé permet d'empêcher l'accès direct à un attribut ?",
                        options: ["private", "final", "static", "transient"],
                        correctIndex: 0,
                        explanation: "private empêche tout accès direct depuis l'extérieur de la classe, favorisant l'encapsulation."
                    },
                    {
                        question: "Quel concept POO permet de modifier le comportement d'une méthode héritée ?",
                        options: ["Surcharge", "Redéfinition", "Héritage", "Encapsulation"],
                        correctIndex: 1,
                        explanation: "La redéfinition (override) permet à une sous-classe de fournir une implémentation spécifique d'une méthode héritée."
                    },
                    {
                        question: "Quel est le but de l'interface fonctionnelle en Java ?",
                        options: [
                            "Remplacer les classes",
                            "Permettre les expressions lambda",
                            "Implémenter plusieurs héritages",
                            "Cacher les données"
                        ],
                        correctIndex: 1,
                        explanation: "Une interface fonctionnelle (une seule méthode abstraite) permet d'utiliser des expressions lambda (ex: Runnable)."
                    },
                    {
                        question: "Quel concept POO est illustré par une méthode 'save()' dans 'DatabaseSaver' et 'FileSaver' ?",
                        options: ["Encapsulation", "Polymorphisme", "Héritage", "Surcharge"],
                        correctIndex: 1,
                        explanation: "Polymorphisme : même méthode, comportement différent selon l'implémentation."
                    },
                    {
                        question: "Quel est le rôle d'un diagramme de classes en POO ?",
                        options: [
                            "Montrer les interactions",
                            "Représenter la structure statique du système",
                            "Décrire le flux de contrôle",
                            "Tester le code"
                        ],
                        correctIndex: 1,
                        explanation: "Le diagramme de classes montre les classes, leurs attributs, méthodes et relations (héritage, association, etc.)."
                    }
                ],
           uml: [
                    {
                        question: "Quel diagramme UML est utilisé pour modéliser les interactions entre objets dans un cas d'utilisation spécifique ?",
                        options: ["Diagramme de cas d'utilisation", "Diagramme de classes", "Diagramme de séquence", "Diagramme de déploiement"],
                        correctIndex: 2,
                        explanation: "Le diagramme de séquence montre comment les objets interagissent entre eux et dans quel ordre, pour un scénario particulier."
                    },
                    {
                        question: "Comment représente-t-on une relation d'héritage entre deux classes dans un diagramme de classes UML ?",
                        options: [
                            "Par une flèche pointillée avec un triangle vide",
                            "Par une flèche pleine avec un triangle plein",
                            "Par une ligne pointillée",
                            "Par une ligne pleine"
                        ],
                        correctIndex: 1,
                        explanation: "Une relation d'héritage (généralisation) est représentée par une flèche avec une ligne continue et une pointe fermée (triangle) dirigée de la classe enfant vers la classe parent."
                    },
                    {
                        question: "Que signifient les symboles -, #, ~ devant un attribut ou une méthode dans un diagramme de classes UML ?",
                        options: [
                            "- : public, # : private, ~ : protected",
                            "- : private, # : protected, ~ : package (default)",
                            "- : static, # : final, ~ : abstract",
                            "Ce sont des annotations sans signification standard."
                        ],
                        correctIndex: 1,
                        explanation: "En UML, les symboles de visibilité sont : - pour private (privé), + pour public (public), # pour protected (protégé) et ~ pour package (paquet)."
                    },
                    {
                        question: "Quel diagramme UML montre le flux d'activités ou les flux de travail ?",
                        options: ["Diagramme de séquence", "Diagramme d'activité", "Diagramme de cas d'utilisation", "Diagramme de déploiement"],
                        correctIndex: 1,
                        explanation: "Le diagramme d'activité modélise le flux de travail ou les activités d'un processus, montrant la séquence et les conditions des activités."
                    },
                    {
                        question: "Quel élément UML représente une instance d'une classe avec des valeurs spécifiques ?",
                        options: ["Objet", "Acteur", "Noeud", "Composant"],
                        correctIndex: 0,
                        explanation: "Un objet dans UML représente une instance spécifique d'une classe, avec des valeurs d'attributs particulières."
                    },
                    {
                        question: "Quel diagramme UML est utilisé pour représenter les cas d'utilisation d'un système ?",
                        options: ["Diagramme de classes", "Diagramme de séquence", "Diagramme de cas d'utilisation", "Diagramme d'états"],
                        correctIndex: 2,
                        explanation: "Le diagramme de cas d'utilisation montre les fonctionnalités du système vues par les acteurs externes."
                    },
                    {
                        question: "Quel symbole UML représente un acteur dans un diagramme de cas d'utilisation ?",
                        options: ["Un rectangle", "Un cercle", "Un bonhomme (stick figure)", "Une flèche"],
                        correctIndex: 2,
                        explanation: "Un acteur est représenté par un petit bonhomme. Il représente un rôle joué par un utilisateur ou un système externe."
                    },
                    {
                        question: "Quel diagramme UML montre les états possibles d'un objet et les transitions entre eux ?",
                        options: ["Diagramme de séquence", "Diagramme d'activité", "Diagramme d'états-transitions", "Diagramme de classes"],
                        correctIndex: 2,
                        explanation: "Le diagramme d'états-transitions modélise le comportement dynamique d'un objet en fonction de ses états et événements."
                    },
                    {
                        question: "Quelle est la forme d'un nœud dans un diagramme de déploiement UML ?",
                        options: ["Un rectangle", "Un cube", "Un cercle", "Un losange"],
                        correctIndex: 1,
                        explanation: "Un nœud (comme un serveur ou une machine) est représenté par un cube dans un diagramme de déploiement."
                    },
                    {
                        question: "Quel type de flèche représente une association entre deux classes ?",
                        options: ["Ligne pleine", "Flèche pleine", "Ligne pointillée", "Flèche pointillée"],
                        correctIndex: 0,
                        explanation: "Une association est représentée par une ligne pleine entre deux classes. Elle indique une relation sémantique."
                    },
                    {
                        question: "Quel type de relation UML indique qu'un objet est composé d'autres objets ?",
                        options: ["Association", "Agrégation", "Composition", "Héritage"],
                        correctIndex: 2,
                        explanation: "La composition est une relation forte : la partie ne peut exister sans le tout. Représentée par un losange plein."
                    },
                    {
                        question: "Quel symbole représente une agrégation dans un diagramme de classes ?",
                        options: ["Losange vide", "Losange plein", "Triangle vide", "Flèche pointillée"],
                        correctIndex: 0,
                        explanation: "L'agrégation (relation 'tout-partie' faible) est représentée par un losange vide. La partie peut exister indépendamment."
                    },
                    {
                        question: "Quel diagramme UML montre l'architecture physique du système ?",
                        options: ["Diagramme de classes", "Diagramme de déploiement", "Diagramme de séquence", "Diagramme d'activité"],
                        correctIndex: 1,
                        explanation: "Le diagramme de déploiement montre les nœuds physiques (serveurs, machines) et les composants qui y sont déployés."
                    },
                    {
                        question: "Quel élément UML représente une condition de choix dans un diagramme d'activité ?",
                        options: ["Cercle", "Losange", "Flèche", "Barre de synchronisation"],
                        correctIndex: 1,
                        explanation: "Le losange représente un point de décision (fork) dans un diagramme d'activité, avec des flèches étiquetées par des conditions."
                    },
                    {
                        question: "Quel diagramme UML est le plus adapté pour modéliser une conversation entre un utilisateur et un système ?",
                        options: ["Diagramme de classes", "Diagramme de séquence", "Diagramme de déploiement", "Diagramme d'états"],
                        correctIndex: 1,
                        explanation: "Le diagramme de séquence est idéal pour montrer l'ordre chronologique des messages entre objets ou acteurs."
                    },
                    {
                        question: "Quel est le rôle d'un « include » entre deux cas d'utilisation ?",
                        options: [
                            "Indiquer une relation facultative",
                            "Inclure un comportement obligatoire",
                            "Spécialiser un cas d'utilisation",
                            "Remplacer un cas d'utilisation"
                        ],
                        correctIndex: 1,
                        explanation: "« include » signifie que le cas d'utilisation inclus est toujours exécuté dans le cas d'utilisation source. Relation obligatoire."
                    },
                    {
                        question: "Quel est le rôle d'un « extend » entre deux cas d'utilisation ?",
                        options: [
                            "Ajouter un comportement optionnel",
                            "Appeler un cas d'utilisation obligatoire",
                            "Hériter d'un cas d'utilisation",
                            "Créer une branche"
                        ],
                        correctIndex: 0,
                        explanation: "« extend » permet d'ajouter un comportement optionnel à un cas d'utilisation, sous certaines conditions."
                    },
                    {
                        question: "Quel élément UML représente une méthode dans une classe ?",
                        options: ["Première section", "Deuxième section", "Troisième section", "Flèche"],
                        correctIndex: 2,
                        explanation: "Dans un diagramme de classes, une classe est divisée en trois sections : nom, attributs, méthodes."
                    },
                    {
                        question: "Quel diagramme UML est utilisé pour représenter la structure statique d'un système ?",
                        options: ["Diagramme de séquence", "Diagramme de classes", "Diagramme d'activité", "Diagramme d'états"],
                        correctIndex: 1,
                        explanation: "Le diagramme de classes montre les classes, leurs attributs, méthodes et relations (héritage, association, etc.)."
                    },
                    {
                        question: "Quel type de flèche représente une dépendance en UML ?",
                        options: ["Ligne pointillée", "Flèche pointillée", "Ligne pleine", "Flèche pleine"],
                        correctIndex: 1,
                        explanation: "Une dépendance est représentée par une flèche pointillée. Elle indique qu'un élément dépend du changement d'un autre."
                    },
                    {
                        question: "Quel élément UML représente un processus asynchrone dans un diagramme de séquence ?",
                        options: ["Flèche pleine", "Flèche en pointillée", "Flèche ouverte", "Message retourné"],
                        correctIndex: 2,
                        explanation: "Un message asynchrone (ex: signal) est représenté par une flèche ouverte. L'expéditeur ne bloque pas en attendant la réponse."
                    },
                    {
                        question: "Quel diagramme UML est utilisé pour modéliser le comportement d'un système au fil du temps ?",
                        options: ["Diagramme de classes", "Diagramme de séquence", "Diagramme de déploiement", "Diagramme de composants"],
                        correctIndex: 1,
                        explanation: "Le diagramme de séquence montre l'évolution des interactions entre objets dans le temps."
                    },
                    {
                        question: "Quel est le symbole d'une classe abstraite dans un diagramme de classes ?",
                        options: ["Nom en italique", "Nom en gras", "Avec un losange", "Avec une flèche"],
                        correctIndex: 0,
                        explanation: "En UML, une classe abstraite a son nom écrit en italique, ou on ajoute le stéréotype <<abstract>>."
                    },
                    {
                        question: "Quel élément UML représente un point de synchronisation dans un diagramme d'activité ?",
                        options: ["Barre noire épaisse", "Losange", "Cercle", "Flèche"],
                        correctIndex: 0,
                        explanation: "Une barre de synchronisation (barre noire) regroupe ou divise plusieurs flux d'activités en parallèle."
                    },
                    {
                        question: "Quel diagramme UML montre les composants logiciels et leurs dépendances ?",
                        options: ["Diagramme de classes", "Diagramme de composants", "Diagramme de déploiement", "Diagramme de séquence"],
                        correctIndex: 1,
                        explanation: "Le diagramme de composants montre les modules logiciels, leurs interfaces et leurs dépendances."
                    },
                    {
                        question: "Quel est le stéréotype UML pour une interface ?",
                        options: ["<<interface>>", "<<class>>", "<<abstract>>", "<<service>>"],
                        correctIndex: 0,
                        explanation: "Une interface est souvent notée avec le stéréotype <<interface>> au-dessus de son nom."
                    },
                    {
                        question: "Quel type de relation indique qu'un objet crée un autre objet ?",
                        options: ["Création", "Instantiation", "Création (stéréotype <<create>>)", "Héritage"],
                        correctIndex: 2,
                        explanation: "On peut utiliser le stéréotype <<create>> sur une flèche pour indiquer qu'un objet en crée un autre."
                    },
                    {
                        question: "Quel diagramme UML est le plus adapté pour modéliser un algorithme complexe ?",
                        options: ["Diagramme de classes", "Diagramme d'activité", "Diagramme de séquence", "Diagramme de déploiement"],
                        correctIndex: 1,
                        explanation: "Le diagramme d'activité est idéal pour modéliser des algorithmes, des workflows ou des processus décisionnels."
                    },
                    {
                        question: "Quel élément UML représente un événement dans un diagramme d'états ?",
                        options: ["Transition", "État", "Guard", "Action"],
                        correctIndex: 0,
                        explanation: "Une transition est déclenchée par un événement (ex: clic, message) et fait passer d'un état à un autre."
                    },
                    {
                        question: "Quel est le point de départ dans un diagramme d'activité ?",
                        options: ["Cercle plein", "Cercle avec bordure", "Losange", "Flèche"],
                        correctIndex: 0,
                        explanation: "Le cercle plein (état initial) est le point d'entrée d'un diagramme d'activité."
                    },
                    {
                        question: "Quel est le point de fin dans un diagramme d'activité ?",
                        options: ["Cercle avec point intérieur", "Cercle vide", "Croix", "Flèche terminée"],
                        correctIndex: 0,
                        explanation: "Le point final est représenté par un cercle avec un point noir à l'intérieur."
                    },
                    {
                        question: "Quel diagramme UML montre les messages échangés entre objets dans l'ordre chronologique ?",
                        options: ["Diagramme de classes", "Diagramme de communication", "Diagramme de séquence", "Les deux derniers"],
                        correctIndex: 3,
                        explanation: "Le diagramme de séquence et le diagramme de communication (anciennement collaboration) montrent les interactions entre objets."
                    },
                    {
                        question: "Quel élément UML représente une condition de garde dans un diagramme de séquence ?",
                        options: ["[condition]", "(condition)", "{condition}", "/condition"],
                        correctIndex: 0,
                        explanation: "Une condition de garde est notée entre crochets : [age > 18]. Elle doit être vraie pour que le message soit envoyé."
                    },
                    {
                        question: "Quel type de diagramme UML est le plus utile pour les développeurs ?",
                        options: ["Diagramme de cas d'utilisation", "Diagramme de classes", "Diagramme de déploiement", "Tous selon le besoin"],
                        correctIndex: 3,
                        explanation: "Chaque diagramme a un rôle : classes pour la structure, séquence pour les interactions, déploiement pour l'architecture."
                    },
                    {
                        question: "Quel est le rôle d'un « package » en UML ?",
                        options: [
                            "Regrouper des éléments apparentés",
                            "Remplacer une classe",
                            "Créer une interface",
                            "Modéliser un nœud"
                        ],
                        correctIndex: 0,
                        explanation: "Un package permet d'organiser les éléments UML (classes, cas d'utilisation) en groupes logiques."
                    },
                    {
                        question: "Quel diagramme UML est le plus utile pour les chefs de projet ?",
                        options: ["Diagramme de cas d'utilisation", "Diagramme de classes", "Diagramme de séquence", "Diagramme d'états"],
                        correctIndex: 0,
                        explanation: "Le diagramme de cas d'utilisation montre les fonctionnalités du système vues par l'utilisateur, utile pour les discussions métier."
                    },
                    {
                        question: "Quel élément UML représente une interface dans un diagramme de classes ?",
                        options: ["Classe avec <<interface>>", "Cercle", "Les deux", "Aucun"],
                        correctIndex: 2,
                        explanation: "On peut représenter une interface comme une classe avec <<interface>> ou comme un cercle (notation ball-and-socket)."
                    },
                    {
                        question: "Quel diagramme UML montre les threads ou processus concurrents ?",
                        options: ["Diagramme d'activité", "Diagramme de séquence", "Diagramme d'états", "Diagramme de communication"],
                        correctIndex: 0,
                        explanation: "Le diagramme d'activité peut modéliser des flux parallèles avec des barres de synchronisation."
                    },
                    {
                        question: "Quel est le symbole d'une classe dans un diagramme de classes UML ?",
                        options: ["Rectangle en trois parties", "Cercle", "Losange", "Flèche"],
                        correctIndex: 0,
                        explanation: "Une classe est un rectangle divisé en trois sections : nom, attributs, méthodes."
                    },
                    {
                        question: "Quel diagramme UML est utilisé pour modéliser la base de données ?",
                        options: ["Diagramme de classes", "Diagramme de composants", "Diagramme de déploiement", "Diagramme de séquence"],
                        correctIndex: 0,
                        explanation: "Un diagramme de classes peut être utilisé pour modéliser le modèle de données (entités, relations)."
                    },
                    {
                        question: "Quel est le rôle d'un acteur dans un diagramme de cas d'utilisation ?",
                        options: [
                            "Représenter une classe",
                            "Représenter un utilisateur ou système externe",
                            "Représenter une méthode",
                            "Représenter un état"
                        ],
                        correctIndex: 1,
                        explanation: "Un acteur est une entité externe (humaine ou système) qui interagit avec le système modélisé."
                    },
                    {
                        question: "Quel type de relation indique qu'un cas d'utilisation spécialise un autre ?",
                        options: ["Héritage", "Extend", "Include", "Généralisation"],
                        correctIndex: 3,
                        explanation: "La généralisation entre cas d'utilisation indique qu'un cas spécialise un autre (comme en POO). Représentée par une flèche avec triangle vide."
                    },
                    {
                        question: "Quel diagramme UML montre les objets et leurs liens à un instant donné ?",
                        options: ["Diagramme de classes", "Diagramme d'objets", "Diagramme de séquence", "Diagramme de communication"],
                        correctIndex: 1,
                        explanation: "Le diagramme d'objets montre des instances spécifiques à un moment donné, utile pour illustrer un état du système."
                    },
                    {
                        question: "Quel élément UML représente une méthode statique dans une classe ?",
                        options: ["Soulignée", "Italique", "Gras", "Avec @static"],
                        correctIndex: 0,
                        explanation: "Une méthode ou attribut statique est souligné dans un diagramme de classes UML."
                    },
                    {
                        question: "Quel diagramme UML est le plus utile pour tester les scénarios ?",
                        options: ["Diagramme de séquence", "Diagramme de cas d'utilisation", "Diagramme d'activité", "Tous"],
                        correctIndex: 3,
                        explanation: "Tous peuvent aider : cas d'utilisation pour les scénarios, séquence pour les détails, activité pour les workflows."
                    },
                    {
                        question: "Quel est le symbole d'une classe active en UML ?",
                        options: ["Bordure double", "Bordure simple", "Avec <<active>>", "Les deux premiers"],
                        correctIndex: 3,
                        explanation: "Une classe active (comme un processus) a une bordure double ou le stéréotype <<active>>."
                    },
                    {
                        question: "Quel diagramme UML montre les messages entre composants ?",
                        options: ["Diagramme de composants", "Diagramme de déploiement", "Diagramme de séquence", "Diagramme de communication"],
                        correctIndex: 3,
                        explanation: "Le diagramme de communication (ou de collaboration) montre les objets et les messages échangés entre eux."
                    },
                    {
                        question: "Quel est le rôle d'une classe de contrôle dans un diagramme de séquence ?",
                        options: [
                            "Gérer l'interface utilisateur",
                            "Gérer la logique métier",
                            "Accéder aux données",
                            "Coordiner les interactions"
                        ],
                        correctIndex: 3,
                        explanation: "Une classe de contrôle coordonne les interactions entre l'interface (frontière) et les données (entité)."
                    }
                ],
            sql: [
                    {
                        question: "Quelle clause SQL est utilisée pour filtrer les résultats d'une requête ?",
                        options: ["FILTER", "WHERE", "HAVING", "FIND"],
                        correctIndex: 1,
                        explanation: "La clause WHERE est utilisée pour filtrer les enregistrements et n'inclure que ceux qui satisfont une condition spécifique."
                    },
                    {
                        question: "Quelle fonction d'agrégation permet de compter le nombre de lignes dans un résultat ?",
                        options: ["SUM()", "TOTAL()", "COUNT()", "AVG()"],
                        correctIndex: 2,
                        explanation: "La fonction COUNT() retourne le nombre de lignes qui correspondent à un critère spécifié. COUNT(*) compte toutes les lignes de la table."
                    },
                    {
                        question: "Laquelle de ces commandes fait partie du langage de définition de données (DDL) ?",
                        options: ["SELECT", "UPDATE", "INSERT", "CREATE"],
                        correctIndex: 3,
                        explanation: "CREATE fait partie du DDL (Data Definition Language) qui comprend les commandes pour définir la structure de la base de données. SELECT, UPDATE, INSERT font partie du DML (Data Manipulation Language)."
                    },
                    {
                        question: "Quelle jointure renvoie toutes les lignes de la table de gauche, même s'il n'y a pas de correspondance dans la table de droite ?",
                        options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"],
                        correctIndex: 1,
                        explanation: "LEFT JOIN retourne tous les enregistrements de la table de gauche (première table mentionnée) et les enregistrements correspondants de la table de droite."
                    },
                    {
                        question: "Quelle clause est utilisée pour grouper des lignes qui ont les mêmes valeurs dans des colonnes spécifiques ?",
                        options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"],
                        correctIndex: 1,
                        explanation: "La clause GROUP BY est utilisée pour regrouper des lignes qui ont les mêmes valeurs dans des colonnes spécifiées, généralement avec des fonctions d'agrégation."
                    },
                    {
                        question: "Quelle commande permet de supprimer une table et sa structure ?",
                        options: ["DELETE TABLE", "DROP TABLE", "REMOVE TABLE", "TRUNCATE TABLE"],
                        correctIndex: 1,
                        explanation: "DROP TABLE supprime complètement la table, y compris sa structure, ses données, ses index et ses contraintes."
                    },
                    {
                        question: "Quelle commande insère de nouvelles données dans une table ?",
                        options: ["ADD", "INSERT", "CREATE", "PUT"],
                        correctIndex: 1,
                        explanation: "INSERT INTO nom_table (col1, col2) VALUES (v1, v2); ajoute une ou plusieurs lignes dans une table."
                    },
                    {
                        question: "Quelle commande modifie des données existantes dans une table ?",
                        options: ["CHANGE", "UPDATE", "MODIFY", "SET"],
                        correctIndex: 1,
                        explanation: "UPDATE table SET colonne = valeur WHERE condition; modifie les lignes correspondant à la condition."
                    },
                    {
                        question: "Quelle clause filtre les groupes après regroupement avec GROUP BY ?",
                        options: ["WHERE", "HAVING", "FILTER", "GROUP FILTER"],
                        correctIndex: 1,
                        explanation: "HAVING est utilisée pour filtrer les résultats après GROUP BY. WHERE filtre avant le regroupement."
                    },
                    {
                        question: "Quelle fonction calcule la moyenne d'une colonne numérique ?",
                        options: ["SUM()", "AVG()", "MEAN()", "TOTAL()"],
                        correctIndex: 1,
                        explanation: "AVG(colonne) calcule la moyenne arithmétique des valeurs non NULL dans la colonne."
                    },
                    {
                        question: "Quelle fonction retourne la valeur maximale d'une colonne ?",
                        options: ["MAX()", "LARGEST()", "TOP()", "HIGHEST()"],
                        correctIndex: 0,
                        explanation: "MAX(colonne) retourne la plus grande valeur présente dans la colonne."
                    },
                    {
                        question: "Quelle fonction retourne la valeur minimale d'une colonne ?",
                        options: ["MIN()", "SMALL()", "LOWEST()", "LEAST()"],
                        correctIndex: 0,
                        explanation: "MIN(colonne) retourne la plus petite valeur présente dans la colonne."
                    },
                    {
                        question: "Quelle fonction additionne les valeurs d'une colonne ?",
                        options: ["SUM()", "ADD()", "TOTAL()", "PLUS()"],
                        correctIndex: 0,
                        explanation: "SUM(colonne) retourne la somme de toutes les valeurs non NULL de la colonne."
                    },
                    {
                        question: "Quelle commande permet de sélectionner uniquement des valeurs distinctes ?",
                        options: ["UNIQUE", "DISTINCT", "DIFFERENT", "ONLY"],
                        correctIndex: 1,
                        explanation: "DISTINCT élimine les doublons dans les résultats d'une requête SELECT."
                    },
                    {
                        question: "Quelle clause permet de trier les résultats d'une requête ?",
                        options: ["SORT BY", "ORDER BY", "GROUP BY", "ARRANGE"],
                        correctIndex: 1,
                        explanation: "ORDER BY colonne ASC|DESC permet de trier les résultats par une ou plusieurs colonnes."
                    },
                    {
                        question: "Quelle commande permet de créer une nouvelle base de données ?",
                        options: ["NEW DATABASE", "CREATE DATABASE", "MAKE DB", "ADD DATABASE"],
                        correctIndex: 1,
                        explanation: "CREATE DATABASE nom_db; crée une nouvelle base de données."
                    },
                    {
                        question: "Quelle commande permet de créer une nouvelle table ?",
                        options: ["NEW TABLE", "CREATE TABLE", "MAKE TABLE", "DEFINE TABLE"],
                        correctIndex: 1,
                        explanation: "CREATE TABLE nom_table (col1 TYPE, col2 TYPE); crée une nouvelle table avec ses colonnes et contraintes."
                    },
                    {
                        question: "Quelle commande permet de supprimer tous les enregistrements d'une table sans supprimer la structure ?",
                        options: ["DELETE FROM", "DROP TABLE", "TRUNCATE TABLE", "REMOVE ALL"],
                        correctIndex: 2,
                        explanation: "TRUNCATE TABLE vide complètement la table plus rapidement que DELETE FROM, et ne peut pas être annulé dans certaines bases."
                    },
                    {
                        question: "Quelle jointure retourne uniquement les lignes ayant une correspondance dans les deux tables ?",
                        options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL OUTER JOIN"],
                        correctIndex: 2,
                        explanation: "INNER JOIN ne retourne que les lignes où il y a une correspondance dans les deux tables."
                    },
                    {
                        question: "Quelle jointure retourne toutes les lignes des deux tables ?",
                        options: ["FULL JOIN", "OUTER JOIN", "FULL OUTER JOIN", "Les trois"],
                        correctIndex: 3,
                        explanation: "FULL JOIN, FULL OUTER JOIN ou simplement FULL OUTER sont des synonymes pour retourner toutes les lignes des deux tables, avec NULL quand il n'y a pas de correspondance."
                    },
                    {
                        question: "Quelle commande permet de renommer une table ?",
                        options: ["RENAME TABLE", "ALTER TABLE ... RENAME", "CHANGE TABLE", "Les deux premières"],
                        correctIndex: 3,
                        explanation: "RENAME TABLE ancien TO nouveau; ou ALTER TABLE ancien RENAME TO nouveau; selon les SGBD."
                    },
                    {
                        question: "Quelle commande ajoute une colonne à une table existante ?",
                        options: ["ADD COLUMN", "INSERT COLUMN", "ALTER TABLE ... ADD", "NEW COLUMN"],
                        correctIndex: 2,
                        explanation: "ALTER TABLE table ADD COLUMN nom_col TYPE; ajoute une nouvelle colonne."
                    },
                    {
                        question: "Quelle commande supprime une colonne d'une table ?",
                        options: ["DROP COLUMN", "REMOVE COLUMN", "ALTER TABLE ... DROP COLUMN", "DELETE COLUMN"],
                        correctIndex: 2,
                        explanation: "ALTER TABLE table DROP COLUMN nom_col; supprime une colonne et ses données."
                    },
                    {
                        question: "Quelle commande modifie le type d'une colonne existante ?",
                        options: ["MODIFY COLUMN", "CHANGE COLUMN", "ALTER TABLE ... ALTER COLUMN", "Les trois selon le SGBD"],
                        correctIndex: 3,
                        explanation: "La syntaxe varie : MySQL utilise MODIFY, SQL Server ALTER COLUMN, PostgreSQL ALTER COLUMN TYPE."
                    },
                    {
                        question: "Quelle commande crée un index sur une colonne ?",
                        options: ["CREATE INDEX", "ADD INDEX", "MAKE INDEX", "INDEX ON"],
                        correctIndex: 0,
                        explanation: "CREATE INDEX idx_nom ON table(col); améliore les performances des requêtes de recherche."
                    },
                    {
                        question: "Quelle commande supprime un index ?",
                        options: ["DROP INDEX", "REMOVE INDEX", "DELETE INDEX", "ALTER TABLE ... DROP INDEX"],
                        correctIndex: 3,
                        explanation: "DROP INDEX nom ON table; ou ALTER TABLE table DROP INDEX nom; selon le SGBD."
                    },
                    {
                        question: "Quelle commande commence une transaction ?",
                        options: ["START TRANSACTION", "BEGIN", "TRANSACTION BEGIN", "Les deux premières"],
                        correctIndex: 3,
                        explanation: "START TRANSACTION ou BEGIN démarre une transaction. Les modifications peuvent être validées (COMMIT) ou annulées (ROLLBACK)."
                    },
                    {
                        question: "Quelle commande valide les modifications d'une transaction ?",
                        options: ["SAVE", "APPLY", "COMMIT", "PERSIST"],
                        correctIndex: 2,
                        explanation: "COMMIT rend permanentes toutes les modifications faites depuis le début de la transaction."
                    },
                    {
                        question: "Quelle commande annule les modifications d'une transaction ?",
                        options: ["ROLLBACK", "CANCEL", "UNDO", "REVERT"],
                        correctIndex: 0,
                        explanation: "ROLLBACK annule toutes les modifications faites depuis le début ou depuis un point de sauvegarde (SAVEPOINT)."
                    },
                    {
                        question: "Quelle commande crée un point de sauvegarde dans une transaction ?",
                        options: ["SAVEPOINT", "CHECKPOINT", "MARK", "SAVE"],
                        correctIndex: 0,
                        explanation: "SAVEPOINT nom; crée un point intermédiaire. On peut faire ROLLBACK TO nom; pour revenir à ce point."
                    },
                    {
                        question: "Quel mot-clé garantit qu'une colonne ne peut pas contenir de valeur NULL ?",
                        options: ["NOT NULL", "REQUIRED", "NONULL", "MANDATORY"],
                        correctIndex: 0,
                        explanation: "NOT NULL impose que la colonne ait toujours une valeur. Très utilisé avec les clés primaires."
                    },
                    {
                        question: "Quel mot-clé identifie de manière unique chaque enregistrement dans une table ?",
                        options: ["UNIQUE", "KEY", "PRIMARY KEY", "ID"],
                        correctIndex: 2,
                        explanation: "PRIMARY KEY identifie de manière unique chaque ligne. Elle est automatiquement NOT NULL et UNIQUE."
                    },
                    {
                        question: "Quel mot-clé permet de faire référence à une clé primaire d'une autre table ?",
                        options: ["FOREIGN KEY", "LINK", "REFERENCE", "JOIN KEY"],
                        correctIndex: 0,
                        explanation: "FOREIGN KEY (col) REFERENCES autre_table(col); établit une relation entre deux tables."
                    },
                    {
                        question: "Quelle commande affiche la structure d'une table ?",
                        options: ["DESCRIBE", "SHOW COLUMNS", "EXPLAIN TABLE", "Les deux premières"],
                        correctIndex: 3,
                        explanation: "DESC table; ou SHOW COLUMNS FROM table; affichent la structure : colonnes, types, clés, etc."
                    },
                    {
                        question: "Quelle commande affiche toutes les bases de données ?",
                        options: ["SHOW DATABASES", "LIST DATABASES", "SHOW DB", "GET DATABASES"],
                        correctIndex: 0,
                        explanation: "SHOW DATABASES; liste toutes les bases de données accessibles par l'utilisateur courant."
                    },
                    {
                        question: "Quelle commande affiche toutes les tables de la base courante ?",
                        options: ["SHOW TABLES", "LIST TABLES", "SHOW ALL", "GET TABLES"],
                        correctIndex: 0,
                        explanation: "SHOW TABLES; affiche la liste des tables dans la base de données actuellement sélectionnée."
                    },
                    {
                        question: "Quelle commande affiche les privilèges d'un utilisateur ?",
                        options: ["SHOW GRANTS", "SHOW PRIVILEGES", "SHOW USER", "DESCRIBE USER"],
                        correctIndex: 0,
                        explanation: "SHOW GRANTS FOR utilisateur; affiche les privilèges accordés à un utilisateur."
                    },
                    {
                        question: "Quelle commande crée un nouvel utilisateur ?",
                        options: ["ADD USER", "CREATE USER", "NEW USER", "INSERT USER"],
                        correctIndex: 1,
                        explanation: "CREATE USER 'nom'@'hôte' IDENTIFIED BY 'motdepasse'; crée un nouvel utilisateur."
                    },
                    {
                        question: "Quelle commande accorde des privilèges à un utilisateur ?",
                        options: ["GRANT", "ALLOW", "PERMIT", "GIVE"],
                        correctIndex: 0,
                        explanation: "GRANT SELECT, INSERT ON db.* TO 'user'@'host'; accorde des privilèges spécifiques."
                    },
                    {
                        question: "Quelle commande révoque des privilèges à un utilisateur ?",
                        options: ["REVOKE", "REMOVE", "DENY", "CANCEL"],
                        correctIndex: 0,
                        explanation: "REVOKE DELETE ON db.* FROM 'user'@'host'; retire des privilèges accordés précédemment."
                    },
                    {
                        question: "Quelle commande affiche le plan d'exécution d'une requête ?",
                        options: ["EXPLAIN", "ANALYZE", "TRACE", "PROFILE"],
                        correctIndex: 0,
                        explanation: "EXPLAIN SELECT ... montre comment SQL exécute la requête : utilisation des index, jointures, etc."
                    },
                    {
                        question: "Quelle commande sauvegarde une base de données en ligne de commande (MySQL) ?",
                        options: ["mysqldump", "mysqlbackup", "dumpdb", "backup"],
                        correctIndex: 0,
                        explanation: "mysqldump -u user -p db > backup.sql sauvegarde la structure et les données de la base."
                    },
                    {
                        question: "Quelle commande restaure une base de données à partir d'un dump ?",
                        options: ["mysql", "restore", "source", "Les deux premières"],
                        correctIndex: 3,
                        explanation: "mysql -u user -p db < backup.sql restaure une base à partir d'un fichier SQL généré par mysqldump."
                    },
                    {
                        question: "Quelle commande permet de combiner deux requêtes avec suppression des doublons ?",
                        options: ["UNION", "JOIN", "MERGE", "COMBINE"],
                        correctIndex: 0,
                        explanation: "UNION combine les résultats de deux requêtes et supprime les doublons. UNION ALL les conserve."
                    },
                    {
                        question: "Quelle commande permet d'insérer des données provenant d'une autre requête ?",
                        options: ["INSERT INTO ... SELECT", "COPY FROM", "IMPORT", "PASTE"],
                        correctIndex: 0,
                        explanation: "INSERT INTO table1 SELECT * FROM table2; permet d'insérer des données issues d'une requête."
                    },
                    {
                        question: "Quelle commande permet de mettre à jour une table avec des données d'une autre table ?",
                        options: ["UPDATE ... JOIN", "MERGE", "UPDATE FROM", "Les trois selon le SGBD"],
                        correctIndex: 3,
                        explanation: "UPDATE avec JOIN (MySQL), UPDATE FROM (PostgreSQL), ou MERGE (SQL Server) permettent des mises à jour basées sur une autre table."
                    },
                    {
                        question: "Quelle commande permet de supprimer des doublons dans une table ?",
                        options: ["DELETE avec sous-requête", "DISTINCT dans DELETE", "REMOVE DUPLICATES", "UNIQUE"],
                        correctIndex: 0,
                        explanation: "On utilise souvent une sous-requête ou une jointure pour identifier et supprimer les doublons."
                    },
                    {
                        question: "Quelle fonction retourne la longueur d'une chaîne de caractères ?",
                        options: ["LENGTH()", "LEN()", "SIZE()", "STRING_LENGTH()"],
                        correctIndex: 0,
                        explanation: "LENGTH(chaine) retourne le nombre de caractères dans une chaîne (MySQL, PostgreSQL). LEN() est utilisé en SQL Server."
                    },
                    {
                        question: "Quelle fonction extrait une sous-chaîne à partir d'une position donnée ?",
                        options: ["SUBSTRING()", "MID()", "EXTRACT()", "PART()"],
                        correctIndex: 0,
                        explanation: "SUBSTRING(chaine, debut, longueur) extrait une partie de la chaîne. Syntaxe similaire dans la plupart des SGBD."
                    },
                    {
                        question: "Quelle fonction convertit une chaîne en majuscules ?",
                        options: ["UPPER()", "UCASE()", "TO_UPPER()", "CAPITAL()"],
                        correctIndex: 0,
                        explanation: "UPPER(chaine) convertit tous les caractères en majuscules."
                    },
                    {
                        question: "Quelle fonction convertit une chaîne en minuscules ?",
                        options: ["LOWER()", "LCASE()", "TO_LOWER()", "SMALL()"],
                        correctIndex: 0,
                        explanation: "LOWER(chaine) convertit tous les caractères en minuscules."
                    },
                    {
                        question: "Quelle fonction remplace une sous-chaîne par une autre ?",
                        options: ["REPLACE()", "SUBSTITUTE()", "CHANGE()", "SWAP()"],
                        correctIndex: 0,
                        explanation: "REPLACE(chaine, 'ancien', 'nouveau') remplace toutes les occurrences d'une sous-chaîne."
                    },
                    {
                        question: "Quelle commande permet de créer une vue ?",
                        options: ["CREATE VIEW", "MAKE VIEW", "NEW VIEW", "DEFINE VIEW"],
                        correctIndex: 0,
                        explanation: "CREATE VIEW nom_vue AS SELECT ... crée une vue, une requête stockée qui se comporte comme une table virtuelle."
                    },
                    {
                        question: "Quelle commande supprime une vue ?",
                        options: ["DROP VIEW", "DELETE VIEW", "REMOVE VIEW", "ERASE VIEW"],
                        correctIndex: 0,
                        explanation: "DROP VIEW nom_vue; supprime une vue existante."
                    },
                    {
                        question: "Quelle commande permet d'ajouter une contrainte de clé étrangère ?",
                        options: ["ALTER TABLE ... ADD FOREIGN KEY", "ADD FOREIGN KEY", "LINK TABLES", "SET RELATION"],
                        correctIndex: 0,
                        explanation: "ALTER TABLE enfant ADD FOREIGN KEY (col) REFERENCES parent(col); crée une clé étrangère."
                    },
                    {
                        question: "Quelle commande supprime une contrainte de clé étrangère ?",
                        options: ["ALTER TABLE ... DROP FOREIGN KEY", "DROP FOREIGN KEY", "REMOVE CONSTRAINT", "DELETE FOREIGN KEY"],
                        correctIndex: 0,
                        explanation: "ALTER TABLE table DROP FOREIGN KEY nom_contrainte; supprime une clé étrangère."
                    },
                    {
                        question: "Quelle commande affiche les processus en cours d'exécution sur le serveur SQL ?",
                        options: ["SHOW PROCESSLIST", "SHOW STATUS", "SHOW CONNECTIONS", "SHOW SESSIONS"],
                        correctIndex: 0,
                        explanation: "SHOW PROCESSLIST (MySQL) affiche les requêtes en cours. Autres SGBD ont des commandes similaires."
                    },
                    {
                        question: "Quelle commande termine une requête ou connexion bloquante ?",
                        options: ["KILL", "STOP", "END", "TERMINATE"],
                        correctIndex: 0,
                        explanation: "KILL id_process; interrompt une requête ou une connexion bloquante (MySQL)."
                    },
                    {
                        question: "Quelle commande affiche les variables système de MySQL ?",
                        options: ["SHOW VARIABLES", "SHOW STATUS", "SHOW CONFIG", "SHOW SYSTEM"],
                        correctIndex: 0,
                        explanation: "SHOW VARIABLES LIKE 'key_buffer_size'; affiche les paramètres de configuration du serveur."
                    },
                    {
                        question: "Quelle commande affiche les statistiques d'exécution de MySQL ?",
                        options: ["SHOW STATUS", "SHOW VARIABLES", "SHOW METRICS", "SHOW PERF"],
                        correctIndex: 0,
                        explanation: "SHOW STATUS affiche des compteurs comme le nombre de requêtes, connexions, etc."
                    },
                    {
                        question: "Quel type de jointure ne nécessite pas de clause ON ?",
                        options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "FULL JOIN"],
                        correctIndex: 2,
                        explanation: "CROSS JOIN produit le produit cartésien de deux tables (toutes les combinaisons possibles)."
                    },
                    {
                        question: "Quelle commande permet de commenter une requête SQL ?",
                        options: ["--", "#", "/* */", "Les trois"],
                        correctIndex: 3,
                        explanation: "MySQL supporte -- commentaire, # commentaire (en ligne de commande), et /* bloc */."
                    },
                    {
                        question: "Quelle commande permet de limiter le nombre de résultats retournés ?",
                        options: ["LIMIT", "TOP", "ROWNUM", "Les trois selon le SGBD"],
                        correctIndex: 3,
                        explanation: "LIMIT (MySQL, PostgreSQL), TOP (SQL Server), ROWNUM (Oracle) permettent de limiter les résultats."
                    },
                    {
                        question: "Quelle commande permet de sauter des résultats avant d'en retourner ?",
                        options: ["OFFSET", "SKIP", "IGNORE", "Les deux premières"],
                        correctIndex: 3,
                        explanation: "OFFSET est utilisé avec LIMIT pour la pagination. Ex: LIMIT 10 OFFSET 20."
                    },
                    {
                        question: "Quelle commande permet de créer une table à partir du résultat d'une requête ?",
                        options: ["CREATE TABLE ... AS SELECT", "COPY TABLE", "MAKE TABLE", "SELECT INTO"],
                        correctIndex: 0,
                        explanation: "CREATE TABLE nouvelle AS SELECT * FROM ancienne; crée une table avec les données d'une requête."
                    },
                    {
                        question: "Quelle commande permet de modifier le nom d'une colonne ?",
                        options: ["RENAME COLUMN", "CHANGE COLUMN", "ALTER TABLE ... RENAME COLUMN", "Les deux premières selon le SGBD"],
                        correctIndex: 3,
                        explanation: "MySQL utilise CHANGE, PostgreSQL et SQL Server utilisent RENAME COLUMN."
                    },
                    {
                        question: "Quelle commande permet de supprimer une base de données ?",
                        options: ["DROP DATABASE", "DELETE DATABASE", "REMOVE DB", "ERASE DATABASE"],
                        correctIndex: 0,
                        explanation: "DROP DATABASE nom_db; supprime complètement la base de données et toutes ses tables."
                    },
                    {
                        question: "Quelle commande permet de commencer une transaction en mode explicite ?",
                        options: ["BEGIN", "START TRANSACTION", "TRANSACTION BEGIN", "Les deux premières"],
                        correctIndex: 3,
                        explanation: "BEGIN ou START TRANSACTION démarre une transaction. COMMIT ou ROLLBACK la termine."
                    },
                    {
                        question: "Quelle commande permet de créer une clé primaire lors de la création d'une table ?",
                        options: ["PRIMARY KEY", "KEY", "UNIQUE", "ID"],
                        correctIndex: 0,
                        explanation: "PRIMARY KEY (col) définit la colonne comme clé primaire dans la commande CREATE TABLE."
                    },
                    {
                        question: "Quelle commande permet d'ajouter une clé primaire à une table existante ?",
                        options: ["ALTER TABLE ... ADD PRIMARY KEY", "ADD PRIMARY KEY", "SET PRIMARY KEY", "MAKE PRIMARY"],
                        correctIndex: 0,
                        explanation: "ALTER TABLE table ADD PRIMARY KEY (col); ajoute une contrainte de clé primaire."
                    },
                    {
                        question: "Quelle commande permet de supprimer une clé primaire ?",
                        options: ["ALTER TABLE ... DROP PRIMARY KEY", "DROP PRIMARY KEY", "REMOVE PRIMARY", "DELETE KEY"],
                        correctIndex: 0,
                        explanation: "ALTER TABLE table DROP PRIMARY KEY; supprime la contrainte de clé primaire."
                    },
                    {
                        question: "Quelle commande permet de supprimer une contrainte UNIQUE ?",
                        options: ["ALTER TABLE ... DROP INDEX", "DROP CONSTRAINT", "REMOVE UNIQUE", "DELETE INDEX"],
                        correctIndex: 0,
                        explanation: "Dans MySQL, les contraintes UNIQUE sont des index. On les supprime avec DROP INDEX."
                    }
                ],
            mysql: [
                {
                    question: "Quel type de moteur de stockage MySQL est transactionnel et prend en charge les clés étrangères ?",
                    options: ["MyISAM", "InnoDB", "MEMORY", "CSV"],
                    correctIndex: 1,
                    explanation: "InnoDB est le moteur de stockage transactionnel par défaut de MySQL qui prend en charge les transactions ACID, les clés étrangères et la récupération crash-safe."
                },
                {
                    question: "Quelle commande MySQL permet de modifier la structure d'une table existante ?",
                    options: ["MODIFY TABLE", "CHANGE TABLE", "ALTER TABLE", "UPDATE TABLE"],
                    correctIndex: 2,
                    explanation: "ALTER TABLE est utilisée pour ajouter, modifier ou supprimer des colonnes et des contraintes dans une table existante."
                },
                {
                    question: "Quelle fonction MySQL retourne la date et l'heure actuelles ?",
                    options: ["CURRENT_DATE()", "NOW()", "TODAY()", "CURRENT_TIME()"],
                    correctIndex: 1,
                    explanation: "NOW() retourne la date et l'heure actuelles du système. CURDATE() retourne seulement la date et CURTIME() seulement l'heure."
                },
                {
                    question: "Quelle clause permet d'éviter les doublons dans les résultats d'une requête SELECT ?",
                    options: ["UNIQUE", "DISTINCT", "DIFFERENT", "ONLY"],
                    correctIndex: 1,
                    explanation: "DISTINCT est utilisé pour retourner des valeurs distinctes (différentes), éliminant les doublons des résultats."
                },
                {
                    question: "Quelle commande est utilisée pour supprimer définitivement des enregistrements d'une table ?",
                    options: ["REMOVE", "DELETE", "DROP", "ERASE"],
                    correctIndex: 1,
                    explanation: "DELETE supprime des enregistrements d'une table. TRUNCATE TABLE supprime tous les enregistrements plus rapidement, et DROP TABLE supprime complètement la table."
                },
                {
                    question: "Quelle commande permet de créer une nouvelle base de données ?",
                    options: ["NEW DATABASE", "CREATE DATABASE", "MAKE DATABASE", "ADD DATABASE"],
                    correctIndex: 1,
                    explanation: "CREATE DATABASE nom_db; crée une nouvelle base de données. On peut ajouter IF NOT EXISTS pour éviter les erreurs si elle existe déjà."
                },
                {
                    question: "Quelle commande permet de sélectionner une base de données à utiliser ?",
                    options: ["USE", "SELECT DATABASE", "OPEN", "CONNECT"],
                    correctIndex: 0,
                    explanation: "USE nom_db; permet de sélectionner la base de données active pour les requêtes suivantes."
                },
                {
                    question: "Quelle commande permet de créer une nouvelle table ?",
                    options: ["NEW TABLE", "MAKE TABLE", "CREATE TABLE", "INSERT TABLE"],
                    correctIndex: 2,
                    explanation: "CREATE TABLE nom_table (col1 TYPE, col2 TYPE); crée une nouvelle table avec ses colonnes et types."
                },
                {
                    question: "Quelle commande insère des données dans une table ?",
                    options: ["ADD", "INSERT", "CREATE", "PUT"],
                    correctIndex: 1,
                    explanation: "INSERT INTO table (col1, col2) VALUES (v1, v2); ajoute une ou plusieurs lignes dans une table."
                },
                {
                    question: "Quelle commande met à jour des enregistrements existants ?",
                    options: ["CHANGE", "MODIFY", "UPDATE", "SET"],
                    correctIndex: 2,
                    explanation: "UPDATE table SET colonne = valeur WHERE condition; modifie les lignes correspondant à la condition."
                },
                {
                    question: "Quelle clause filtre les lignes dans une requête SELECT ?",
                    options: ["WHERE", "HAVING", "FILTER", "GROUP BY"],
                    correctIndex: 0,
                    explanation: "WHERE filtre les lignes avant agrégation. HAVING filtre après GROUP BY."
                },
                {
                    question: "Quelle clause est utilisée pour regrouper des lignes ayant les mêmes valeurs ?",
                    options: ["GROUP BY", "ORDER BY", "SORT BY", "COLLECT"],
                    correctIndex: 0,
                    explanation: "GROUP BY regroupe les lignes par valeur commune, souvent utilisé avec des fonctions d'agrégation comme COUNT(), SUM(), AVG()."
                },
                {
                    question: "Quelle fonction compte le nombre de lignes dans un résultat ?",
                    options: ["SUM()", "COUNT()", "TOTAL()", "NUMBER()"],
                    correctIndex: 1,
                    explanation: "COUNT(*) compte toutes les lignes. COUNT(colonne) compte les lignes non NULL dans cette colonne."
                },
                {
                    question: "Quelle fonction calcule la moyenne d'une colonne numérique ?",
                    options: ["AVG()", "MEAN()", "AVERAGE()", "SUM()/COUNT()"],
                    correctIndex: 0,
                    explanation: "AVG(colonne) calcule la moyenne arithmétique des valeurs non NULL dans la colonne."
                },
                {
                    question: "Quelle fonction retourne la valeur maximale d'une colonne ?",
                    options: ["MAX()", "LARGEST()", "TOP()", "HIGHEST()"],
                    correctIndex: 0,
                    explanation: "MAX(colonne) retourne la plus grande valeur présente dans la colonne."
                },
                {
                    question: "Quelle fonction retourne la valeur minimale d'une colonne ?",
                    options: ["MIN()", "SMALL()", "LOWEST()", "LEAST()"],
                    correctIndex: 0,
                    explanation: "MIN(colonne) retourne la plus petite valeur présente dans la colonne."
                },
                {
                    question: "Quelle fonction additionne les valeurs d'une colonne ?",
                    options: ["SUM()", "ADD()", "TOTAL()", "PLUS()"],
                    correctIndex: 0,
                    explanation: "SUM(colonne) retourne la somme de toutes les valeurs non NULL de la colonne."
                },
                {
                    question: "Quelle clause trie les résultats d'une requête ?",
                    options: ["ORDER BY", "SORT BY", "GROUP BY", "ARRANGE"],
                    correctIndex: 0,
                    explanation: "ORDER BY colonne ASC|DESC permet de trier les résultats par une ou plusieurs colonnes."
                },
                {
                    question: "Quelle commande supprime une table et sa structure ?",
                    options: ["DELETE TABLE", "DROP TABLE", "REMOVE TABLE", "TRUNCATE TABLE"],
                    correctIndex: 1,
                    explanation: "DROP TABLE supprime complètement la table, y compris sa structure, ses données et ses index."
                },
                {
                    question: "Quelle commande vide une table mais conserve sa structure ?",
                    options: ["DELETE FROM", "TRUNCATE TABLE", "DROP TABLE", "CLEAR TABLE"],
                    correctIndex: 1,
                    explanation: "TRUNCATE TABLE vide la table plus rapidement que DELETE FROM, sans possibilité de rollback dans certains moteurs."
                },
                {
                    question: "Quelle commande commence une transaction ?",
                    options: ["START TRANSACTION", "BEGIN", "TRANSACTION BEGIN", "Les deux premières"],
                    correctIndex: 3,
                    explanation: "START TRANSACTION ou BEGIN démarre une transaction. Les modifications peuvent être validées (COMMIT) ou annulées (ROLLBACK)."
                },
                {
                    question: "Quelle commande valide les modifications d'une transaction ?",
                    options: ["SAVE", "APPLY", "COMMIT", "PERSIST"],
                    correctIndex: 2,
                    explanation: "COMMIT rend permanentes toutes les modifications faites depuis le début de la transaction."
                },
                {
                    question: "Quelle commande annule les modifications d'une transaction ?",
                    options: ["ROLLBACK", "CANCEL", "UNDO", "REVERT"],
                    correctIndex: 0,
                    explanation: "ROLLBACK annule toutes les modifications faites depuis le début ou depuis un point de sauvegarde (SAVEPOINT)."
                },
                {
                    question: "Quelle commande crée un point de sauvegarde dans une transaction ?",
                    options: ["SAVEPOINT", "CHECKPOINT", "MARK", "SAVE"],
                    correctIndex: 0,
                    explanation: "SAVEPOINT nom; crée un point intermédiaire. On peut faire ROLLBACK TO nom; pour revenir à ce point."
                },
                {
                    question: "Quel mot-clé garantit que chaque valeur dans une colonne est unique ?",
                    options: ["PRIMARY KEY", "UNIQUE", "DISTINCT", "INDEX"],
                    correctIndex: 1,
                    explanation: "UNIQUE empêche les doublons. PRIMARY KEY = UNIQUE + NOT NULL + identifiant principal."
                },
                {
                    question: "Quel mot-clé identifie de manière unique chaque enregistrement dans une table ?",
                    options: ["UNIQUE", "KEY", "PRIMARY KEY", "ID"],
                    correctIndex: 2,
                    explanation: "PRIMARY KEY identifie de manière unique chaque ligne. Elle est automatiquement NOT NULL et UNIQUE."
                },
                {
                    question: "Quel type de données est utilisé pour stocker du texte long ?",
                    options: ["TEXT", "VARCHAR", "CHAR", "LONGSTRING"],
                    correctIndex: 0,
                    explanation: "TEXT peut stocker jusqu'à 65 535 caractères. MEDIUMTEXT et LONGTEXT permettent plus."
                },
                {
                    question: "Quel type de données est utilisé pour stocker un nombre entier ?",
                    options: ["INT", "FLOAT", "DECIMAL", "NUMBER"],
                    correctIndex: 0,
                    explanation: "INT stocke un entier signé sur 4 octets, de -2 147 483 648 à 2 147 483 647."
                },
                {
                    question: "Quel type de données stocke un nombre à virgule flottante ?",
                    options: ["FLOAT", "INT", "DECIMAL", "DOUBLE"],
                    correctIndex: 0,
                    explanation: "FLOAT stocke un nombre à virgule avec une précision simple. DOUBLE offre une précision double."
                },
                {
                    question: "Quel type de données stocke un nombre décimal précis (ex: monétaire) ?",
                    options: ["DECIMAL", "FLOAT", "DOUBLE", "REAL"],
                    correctIndex: 0,
                    explanation: "DECIMAL(M,D) stocke des nombres exacts, idéal pour les montants d'argent."
                },
                {
                    question: "Quelle commande ajoute une colonne à une table existante ?",
                    options: ["ADD COLUMN", "INSERT COLUMN", "ALTER TABLE ... ADD", "NEW COLUMN"],
                    correctIndex: 2,
                    explanation: "ALTER TABLE table ADD COLUMN nom_colonne TYPE; ajoute une nouvelle colonne."
                },
                {
                    question: "Quelle commande supprime une colonne d'une table ?",
                    options: ["DROP COLUMN", "REMOVE COLUMN", "ALTER TABLE ... DROP", "DELETE COLUMN"],
                    correctIndex: 2,
                    explanation: "ALTER TABLE table DROP COLUMN nom_colonne; supprime une colonne et ses données."
                },
                {
                    question: "Quelle commande modifie le type d'une colonne ?",
                    options: ["MODIFY COLUMN", "CHANGE COLUMN", "ALTER TABLE ... MODIFY", "Les deux premières"],
                    correctIndex: 3,
                    explanation: "ALTER TABLE table MODIFY COLUMN col TYPE; (MySQL) ou CHANGE pour renommer aussi."
                },
                {
                    question: "Quelle commande crée un index sur une colonne ?",
                    options: ["CREATE INDEX", "ADD INDEX", "MAKE INDEX", "INDEX ON"],
                    correctIndex: 0,
                    explanation: "CREATE INDEX idx_nom ON table(col); améliore les performances des requêtes de recherche."
                },
                {
                    question: "Quelle commande supprime un index ?",
                    options: ["DROP INDEX", "REMOVE INDEX", "DELETE INDEX", "ALTER TABLE ... DROP INDEX"],
                    correctIndex: 3,
                    explanation: "DROP INDEX nom ON table; ou ALTER TABLE table DROP INDEX nom;"
                },
                {
                    question: "Quelle clause permet de filtrer les groupes après regroupement ?",
                    options: ["WHERE", "HAVING", "GROUP FILTER", "POST-WHERE"],
                    correctIndex: 1,
                    explanation: "HAVING filtre les résultats après GROUP BY, contrairement à WHERE qui filtre avant."
                },
                {
                    question: "Quelle jointure retourne toutes les lignes de la table de gauche ?",
                    options: ["INNER JOIN", "RIGHT JOIN", "LEFT JOIN", "FULL JOIN"],
                    correctIndex: 2,
                    explanation: "LEFT JOIN retourne toutes les lignes de la table de gauche, même sans correspondance à droite."
                },
                {
                    question: "Quelle jointure retourne uniquement les lignes ayant une correspondance dans les deux tables ?",
                    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "OUTER JOIN"],
                    correctIndex: 2,
                    explanation: "INNER JOIN ne retourne que les lignes où il y a une correspondance dans les deux tables."
                },
                {
                    question: "Quelle jointure retourne toutes les lignes des deux tables ?",
                    options: ["FULL OUTER JOIN", "FULL JOIN", "Les deux", "CROSS JOIN"],
                    correctIndex: 2,
                    explanation: "FULL JOIN (ou FULL OUTER JOIN) retourne toutes les lignes des deux tables, avec NULL quand il n'y a pas de correspondance."
                },
                {
                    question: "Quelle commande affiche la structure d'une table ?",
                    options: ["DESCRIBE", "SHOW COLUMNS", "EXPLAIN TABLE", "Les deux premières"],
                    correctIndex: 3,
                    explanation: "DESC table; ou SHOW COLUMNS FROM table; affichent la structure : colonnes, types, clés, etc."
                },
                {
                    question: "Quelle commande affiche toutes les bases de données ?",
                    options: ["SHOW DATABASES", "LIST DATABASES", "SHOW DB", "GET DATABASES"],
                    correctIndex: 0,
                    explanation: "SHOW DATABASES; liste toutes les bases de données accessibles par l'utilisateur courant."
                },
                {
                    question: "Quelle commande affiche toutes les tables de la base courante ?",
                    options: ["SHOW TABLES", "LIST TABLES", "SHOW ALL", "GET TABLES"],
                    correctIndex: 0,
                    explanation: "SHOW TABLES; affiche la liste des tables dans la base de données actuellement sélectionnée."
                },
                {
                    question: "Quelle commande affiche les privilèges d'un utilisateur ?",
                    options: ["SHOW GRANTS", "SHOW PRIVILEGES", "SHOW USER", "DESCRIBE USER"],
                    correctIndex: 0,
                    explanation: "SHOW GRANTS FOR utilisateur; affiche les privilèges accordés à un utilisateur."
                },
                {
                    question: "Quelle commande crée un nouvel utilisateur ?",
                    options: ["ADD USER", "CREATE USER", "NEW USER", "INSERT USER"],
                    correctIndex: 1,
                    explanation: "CREATE USER 'nom'@'hôte' IDENTIFIED BY 'motdepasse'; crée un nouvel utilisateur."
                },
                {
                    question: "Quelle commande accorde des privilèges à un utilisateur ?",
                    options: ["GRANT", "ALLOW", "PERMIT", "GIVE"],
                    correctIndex: 0,
                    explanation: "GRANT SELECT, INSERT ON db.* TO 'user'@'host'; accorde des privilèges spécifiques."
                },
                {
                    question: "Quelle commande révoque des privilèges à un utilisateur ?",
                    options: ["REVOKE", "REMOVE", "DENY", "CANCEL"],
                    correctIndex: 0,
                    explanation: "REVOKE DELETE ON db.* FROM 'user'@'host'; retire des privilèges accordés précédemment."
                },
                {
                    question: "Quelle commande optimise une table pour améliorer les performances ?",
                    options: ["OPTIMIZE TABLE", "TUNE TABLE", "ANALYZE TABLE", "FIX TABLE"],
                    correctIndex: 0,
                    explanation: "OPTIMIZE TABLE réorganise la table physique et libère l'espace perdu après des suppressions."
                },
                {
                    question: "Quelle commande analyse les clés d'une table pour optimiser les requêtes ?",
                    options: ["ANALYZE TABLE", "CHECK TABLE", "OPTIMIZE TABLE", "EXPLAIN TABLE"],
                    correctIndex: 0,
                    explanation: "ANALYZE TABLE met à jour les statistiques des index, aidant le planificateur de requêtes."
                },
                {
                    question: "Quelle commande vérifie l'intégrité d'une table ?",
                    options: ["CHECK TABLE", "VERIFY TABLE", "TEST TABLE", "VALIDATE TABLE"],
                    correctIndex: 0,
                    explanation: "CHECK TABLE examine une table pour détecter des erreurs (corruption, index incorrects)."
                },
                {
                    question: "Quelle commande répare une table corrompue ?",
                    options: ["REPAIR TABLE", "FIX TABLE", "RESTORE TABLE", "HEAL TABLE"],
                    correctIndex: 0,
                    explanation: "REPAIR TABLE tente de corriger les erreurs détectées dans une table (surtout pour MyISAM)."
                },
                {
                    question: "Quelle commande affiche le plan d'exécution d'une requête ?",
                    options: ["EXPLAIN", "ANALYZE", "TRACE", "PROFILE"],
                    correctIndex: 0,
                    explanation: "EXPLAIN SELECT ... montre comment MySQL exécute la requête : utilisation des index, jointures, etc."
                },
                {
                    question: "Quelle commande sauvegarde une base de données en ligne de commande ?",
                    options: ["mysqldump", "mysqlbackup", "dumpdb", "backup"],
                    correctIndex: 0,
                    explanation: "mysqldump -u user -p db > backup.sql sauvegarde la structure et les données de la base."
                },
                {
                    question: "Quelle commande restaure une base de données à partir d'un dump ?",
                    options: ["mysql", "restore", "source", "Les deux premières"],
                    correctIndex: 3,
                    explanation: "mysql -u user -p db < backup.sql restaure une base à partir d'un fichier SQL généré par mysqldump."
                },
                {
                    question: "Quel attribut garantit qu'une colonne ne peut pas contenir de valeur NULL ?",
                    options: ["NOT NULL", "REQUIRED", "NONULL", "MANDATORY"],
                    correctIndex: 0,
                    explanation: "NOT NULL impose que la colonne ait toujours une valeur. Très utilisé avec les clés primaires."
                },
                {
                    question: "Quel mot-clé permet d'auto-incrémenter une colonne entière ?",
                    options: ["AUTO_INCREMENT", "INCREMENT", "SEQUENCE", "IDENTITY"],
                    correctIndex: 0,
                    explanation: "AUTO_INCREMENT génère automatiquement une valeur unique croissante pour une colonne (souvent clé primaire)."
                },
                {
                    question: "Quelle commande renomme une table ?",
                    options: ["RENAME TABLE", "ALTER TABLE ... RENAME", "Les deux", "CHANGE TABLE NAME"],
                    correctIndex: 2,
                    explanation: "RENAME TABLE ancien TO nouveau; ou ALTER TABLE ancien RENAME TO nouveau;"
                },
                {
                    question: "Quelle commande ajoute une contrainte de clé étrangère ?",
                    options: ["ALTER TABLE ... ADD FOREIGN KEY", "ADD FOREIGN KEY", "LINK TABLES", "SET RELATION"],
                    correctIndex: 0,
                    explanation: "ALTER TABLE enfant ADD FOREIGN KEY (col) REFERENCES parent(col); crée une clé étrangère."
                },
                {
                    question: "Quelle commande supprime une contrainte de clé étrangère ?",
                    options: ["ALTER TABLE ... DROP FOREIGN KEY", "DROP FOREIGN KEY", "REMOVE CONSTRAINT", "DELETE FOREIGN KEY"],
                    correctIndex: 0,
                    explanation: "ALTER TABLE table DROP FOREIGN KEY nom_contrainte; supprime une clé étrangère."
                },
                {
                    question: "Quel type de jointure ne nécessite pas de clause ON ?",
                    options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "FULL JOIN"],
                    correctIndex: 2,
                    explanation: "CROSS JOIN produit le produit cartésien de deux tables (toutes les combinaisons possibles)."
                },
                {
                    question: "Quelle commande affiche les processus en cours d'exécution sur le serveur MySQL ?",
                    options: ["SHOW PROCESSLIST", "SHOW STATUS", "SHOW CONNECTIONS", "SHOW THREADS"],
                    correctIndex: 0,
                    explanation: "SHOW PROCESSLIST affiche les requêtes en cours, utile pour le débogage des performances."
                },
                {
                    question: "Quelle commande affiche les variables système de MySQL ?",
                    options: ["SHOW VARIABLES", "SHOW STATUS", "SHOW CONFIG", "SHOW SYSTEM"],
                    correctIndex: 0,
                    explanation: "SHOW VARIABLES LIKE 'key_buffer_size'; affiche les paramètres de configuration du serveur."
                },
                {
                    question: "Quelle commande affiche les statistiques d'exécution de MySQL ?",
                    options: ["SHOW STATUS", "SHOW VARIABLES", "SHOW METRICS", "SHOW PERF"],
                    correctIndex: 0,
                    explanation: "SHOW STATUS affiche des compteurs comme le nombre de requêtes, connexions, etc."
                },
                {
                    question: "Quelle commande termine une connexion ou requête en cours ?",
                    options: ["KILL", "STOP", "END", "TERMINATE"],
                    correctIndex: 0,
                    explanation: "KILL id_process; interrompt une requête ou une connexion bloquante."
                },
                {
                    question: "Quel outil permet de surveiller les performances de MySQL en temps réel ?",
                    options: ["MySQL Workbench", "Performance Schema", "Slow Query Log", "Les trois"],
                    correctIndex: 3,
                    explanation: "Workbench, Performance Schema et Slow Query Log sont des outils puissants pour analyser les performances."
                },
                {
                    question: "Quel fichier journal enregistre les requêtes qui prennent plus de temps qu'un seuil ?",
                    options: ["Slow Query Log", "Error Log", "General Log", "Binary Log"],
                    correctIndex: 0,
                    explanation: "Le Slow Query Log enregistre les requêtes lentes, utile pour l'optimisation."
                },
                {
                    question: "Quel fichier journal enregistre toutes les modifications pour la réplication et la récupération ?",
                    options: ["Binary Log", "Error Log", "General Log", "Slow Query Log"],
                    correctIndex: 0,
                    explanation: "Le Binary Log enregistre toutes les modifications (INSERT, UPDATE, DELETE), essentiel pour la réplication et la sauvegarde."
                },
                {
                    question: "Quelle commande affiche les variables de session courante ?",
                    options: ["SHOW SESSION VARIABLES", "SHOW VARIABLES", "SHOW LOCAL VARIABLES", "SHOW CONFIG"],
                    correctIndex: 1,
                    explanation: "SHOW VARIABLES affiche les variables de session. Pour les globales : SHOW GLOBAL VARIABLES."
                },
                {
                    question: "Quelle commande modifie une variable de session ?",
                    options: ["SET", "CONFIGURE", "CHANGE", "UPDATE SYSTEM"],
                    correctIndex: 0,
                    explanation: "SET autocommit = 0; modifie une variable de session pour la connexion courante."
                },
                {
                    question: "Quelle commande affiche les bases de données avec leurs caractéristiques ?",
                    options: ["SHOW DATABASES", "SHOW SCHEMAS", "INFORMATION_SCHEMA.SCHEMATA", "Les trois"],
                    correctIndex: 3,
                    explanation: "Les trois permettent d'obtenir des informations sur les bases : SHOW DATABASES est simple, INFORMATION_SCHEMA est complet."
                },
                {
                    question: "Quel schéma contient des métadonnées sur toutes les bases de données ?",
                    options: ["INFORMATION_SCHEMA", "MYSQL", "PERFORMANCE_SCHEMA", "SYS"],
                    correctIndex: 0,
                    explanation: "INFORMATION_SCHEMA est un schéma en lecture seule qui expose des métadonnées (tables, colonnes, privilèges, etc.)."
                },
                {
                    question: "Quel schéma stocke les informations sur les utilisateurs et privilèges ?",
                    options: ["mysql", "INFORMATION_SCHEMA", "performance_schema", "sys"],
                    correctIndex: 0,
                    explanation: "La base mysql contient les tables user, db, tables_priv, etc., gérant les comptes et droits."
                },
                {
                    question: "Quelle commande permet de commenter une requête SQL ?",
                    options: ["--", "#", "/* */", "Les trois"],
                    correctIndex: 3,
                    explanation: "MySQL supporte -- commentaire, # commentaire (en ligne de commande), et /* bloc */."
                }
            ],
            php: [
                {
                    question: "Quel symbole est utilisé pour désigner une variable en PHP ?",
                    options: ["&", "%", "$", "#"],
                    correctIndex: 2,
                    explanation: "En PHP, toutes les variables commencent par le symbole $. Exemple: $maVariable = 'valeur';"
                },
                {
                    question: "Quelle fonction PHP permet de connecter un script à une base de données MySQL ?",
                    options: ["mysql_connect()", "connect_mysql()", "mysqli_connect()", "db_connect()"],
                    correctIndex: 2,
                    explanation: "mysqli_connect() est la fonction pour établir une connexion à une base de données MySQL. L'extension mysqli est recommandée pour les nouvelles applications."
                },
                {
                    question: "Comment débute-t-on une session en PHP ?",
                    options: ["session_start()", "start_session()", "init_session()", "begin_session()"],
                    correctIndex: 0,
                    explanation: "session_start() crée une session ou reprend la session existante. Elle doit être appelée avant tout envoi de contenu au navigateur."
                },
                {
                    question: "Quelle superglobale PHP contient les données des formulaires envoyés avec la méthode POST ?",
                    options: ["$_POST", "$_FORM", "$_REQUEST", "$_DATA"],
                    correctIndex: 0,
                    explanation: "La superglobale $_POST contient les variables envoyées via un formulaire utilisant la méthode POST."
                },
                {
                    question: "Quelle fonction permet de rediriger l'utilisateur vers une autre page en PHP ?",
                    options: ["redirect()", "header()", "location()", "forward()"],
                    correctIndex: 1,
                    explanation: "header('Location: url') envoie un en-tête HTTP pour rediriger le navigateur vers une autre page. Attention à l'appeler avant tout envoi de contenu."
                },
                {
                    question: "Quelle fonction affiche une variable avec son type et sa structure ?",
                    options: ["echo()", "print_r()", "var_dump()", "display()"],
                    correctIndex: 2,
                    explanation: "var_dump() est très utile pour le débogage car elle affiche le type, la taille et la structure des variables, y compris pour les tableaux et objets."
                },
                {
                    question: "Quel opérateur permet de concaténer deux chaînes de caractères en PHP ?",
                    options: ["+", "&", ".", "::"],
                    correctIndex: 2,
                    explanation: "Le point (.) est l'opérateur de concaténation en PHP. Exemple : $a . $b."
                },
                {
                    question: "Quelle fonction permet de vérifier si une variable est définie et non nulle ?",
                    options: ["isset()", "empty()", "defined()", "check()"],
                    correctIndex: 0,
                    explanation: "isset() retourne true si la variable existe et n'est pas null. Très utilisée pour vérifier les champs de formulaire."
                },
                {
                    question: "Quelle fonction échappe les caractères spéciaux dans une chaîne pour une requête SQL ?",
                    options: ["escape_string()", "addslashes()", "mysqli_real_escape_string()", "clean_string()"],
                    correctIndex: 2,
                    explanation: "mysqli_real_escape_string() ajoute des antislash pour protéger contre les injections SQL, mais les requêtes préparées sont préférées."
                },
                {
                    question: "Quel mot-clé permet de définir une constante en PHP ?",
                    options: ["const", "define", "static", "final"],
                    correctIndex: 0,
                    explanation: "On peut utiliser 'const NOM = valeur;' dans une classe ou 'define('NOM', valeur)' globalement."
                },
                {
                    question: "Quel tableau PHP contient les fichiers uploadés via un formulaire ?",
                    options: ["$_FILES", "$_UPLOAD", "$FILES", "$_POST"],
                    correctIndex: 0,
                    explanation: "$_FILES contient les informations sur les fichiers envoyés (nom, type, taille, erreur, etc.)."
                },
                {
                    question: "Quelle fonction démarre la temporisation de sortie en PHP ?",
                    options: ["ob_start()", "buffer_start()", "output_begin()", "start_buffer()"],
                    correctIndex: 0,
                    explanation: "ob_start() active la temporisation de sortie. Le contenu est stocké en mémoire jusqu'à flush() ou fin du script."
                },
                {
                    question: "Quelle fonction permet de détruire une session en PHP ?",
                    options: ["session_destroy()", "session_end()", "session_kill()", "session_remove()"],
                    correctIndex: 0,
                    explanation: "session_destroy() supprime toutes les données associées à la session. Utilisez session_unset() pour effacer les variables."
                },
                {
                    question: "Quelle fonction retourne la longueur d'une chaîne en PHP ?",
                    options: ["str_length()", "strlen()", "stringlen()", "count()"],
                    correctIndex: 1,
                    explanation: "strlen() retourne le nombre de caractères dans une chaîne. Attention : elle compte en octets, pas en caractères Unicode."
                },
                {
                    question: "Quelle fonction permet de convertir une chaîne JSON en tableau PHP ?",
                    options: ["json_to_array()", "decode_json()", "json_decode()", "convert_json()"],
                    correctIndex: 2,
                    explanation: "json_decode($json, true) retourne un tableau associatif. Sans le 'true', elle retourne un objet."
                },
                {
                    question: "Quelle fonction permet d'inclure un fichier et provoque une erreur fatale s'il est manquant ?",
                    options: ["include", "require", "import", "load"],
                    correctIndex: 1,
                    explanation: "require provoque une erreur fatale (E_COMPILE_ERROR) si le fichier est introuvable. include génère seulement un avertissement."
                },
                {
                    question: "Quelle fonction retourne le type d'une variable en PHP ?",
                    options: ["type()", "get_type()", "typeof()", "var_type()"],
                    correctIndex: 1,
                    explanation: "gettype($variable) retourne une chaîne comme 'integer', 'string', 'array', 'object', etc."
                },
                {
                    question: "Quelle fonction permet de formater une date en PHP ?",
                    options: ["format_date()", "date_format()", "date()", "strftime()"],
                    correctIndex: 2,
                    explanation: "date('Y-m-d H:i:s') permet de formater une date selon un motif. Utilisez DateTime pour plus de flexibilité."
                },
                {
                    question: "Quelle fonction retourne le dernier élément d'un tableau ?",
                    options: ["last()", "end()", "tail()", "array_last()"],
                    correctIndex: 1,
                    explanation: "end() déplace le pointeur interne du tableau à la fin et retourne la valeur du dernier élément."
                },
                {
                    question: "Quel est le bon moyen de démarrer un commentaire en PHP ?",
                    options: ["//", "/*", "#", "Les trois sont valides"],
                    correctIndex: 3,
                    explanation: "PHP accepte //, # et /* */ pour les commentaires. // et # pour une ligne, /* */ pour plusieurs lignes."
                },
                {
                    question: "Quelle fonction permet de vérifier si un fichier existe ?",
                    options: ["file_exists()", "is_file()", "check_file()", "exist()"],
                    correctIndex: 0,
                    explanation: "file_exists() retourne true si le fichier ou le dossier existe. is_file() vérifie spécifiquement un fichier."
                },
                {
                    question: "Quelle fonction permet de supprimer un élément d'un tableau par sa clé ?",
                    options: ["remove()", "delete()", "unset()", "pop()"],
                    correctIndex: 2,
                    explanation: "unset($tableau['clé']) supprime un élément. pop() enlève le dernier élément, mais ne cible pas par clé."
                },
                {
                    question: "Quel est le bon moyen d'accéder à une méthode statique d'une classe ?",
                    options: ["->", "::", ".", ":"],
                    correctIndex: 1,
                    explanation: "L'opérateur de portée :: permet d'accéder aux méthodes et propriétés statiques. Ex: MaClasse::maMethode()."
                },
                {
                    question: "Quelle fonction retourne le nombre d'éléments dans un tableau ?",
                    options: ["count()", "size()", "length()", "sizeof()"],
                    correctIndex: 0,
                    explanation: "count() retourne le nombre d'éléments dans un tableau. sizeof() est un alias de count()."
                },
                {
                    question: "Quelle fonction permet d'envoyer un e-mail en PHP ?",
                    options: ["mail()", "send_mail()", "php_mail()", "email()"],
                    correctIndex: 0,
                    explanation: "mail() permet d'envoyer un e-mail. En production, utilisez PHPMailer ou SwiftMailer pour plus de fiabilité."
                },
                {
                    question: "Quelle fonction permet de redémarrer l'index d'un tableau ?",
                    options: ["reset_keys()", "array_reset()", "array_values()", "reindex()"],
                    correctIndex: 2,
                    explanation: "array_values() retourne un tableau avec des clés numériques réindexées à partir de 0."
                },
                {
                    question: "Quelle fonction permet de convertir un tableau en chaîne avec un séparateur ?",
                    options: ["implode()", "join()", "concat()", "merge()"],
                    correctIndex: 0,
                    explanation: "implode(', ', $tableau) retourne une chaîne. join() est un alias de implode()."
                },
                {
                    question: "Quelle fonction retourne le nom du script en cours d'exécution ?",
                    options: ["__FILE__", "$_SCRIPT", "get_script()", "script_name()"],
                    correctIndex: 0,
                    explanation: "__FILE__ est une constante magique qui contient le chemin complet du fichier courant."
                },
                {
                    question: "Quelle fonction permet de démarrer une transaction en PDO ?",
                    options: ["startTransaction()", "beginTransaction()", "initTransaction()", "openTransaction()"],
                    correctIndex: 1,
                    explanation: "PDO::beginTransaction() démarre une transaction. Utilisez commit() ou rollback() ensuite."
                },
                {
                    question: "Quelle fonction retourne l'adresse IP du client en PHP ?",
                    options: ["$_IP", "$_SERVER['IP']", "$_SERVER['REMOTE_ADDR']", "get_ip()"],
                    correctIndex: 2,
                    explanation: "$_SERVER['REMOTE_ADDR'] contient l'adresse IP du client. Attention : peut être faussée par des proxies."
                },
                {
                    question: "Quelle fonction permet de filtrer une entrée utilisateur pour un entier ?",
                    options: ["filter_int()", "intval()", "filter_var()", "clean_int()"],
                    correctIndex: 2,
                    explanation: "filter_var($input, FILTER_VALIDATE_INT) valide et filtre un entier. Plus sécurisé que intval()."
                },
                {
                    question: "Quelle fonction retourne l'extension d'un fichier ?",
                    options: ["file_ext()", "pathinfo()", "get_extension()", "strrchr()"],
                    correctIndex: 1,
                    explanation: "pathinfo($fichier, PATHINFO_EXTENSION) retourne l'extension du fichier de manière fiable."
                },
                {
                    question: "Quelle fonction permet de charger automatiquement les classes en PHP ?",
                    options: ["__autoload()", "spl_autoload()", "spl_autoload_register()", "load_class()"],
                    correctIndex: 2,
                    explanation: "spl_autoload_register() permet d'enregistrer une ou plusieurs fonctions d'autoload. Remplace __autoload()."
                },
                {
                    question: "Quelle fonction retourne le répertoire parent d'un fichier ?",
                    options: ["dirname()", "parent_dir()", "folder()", "pathinfo()"],
                    correctIndex: 0,
                    explanation: "dirname(__FILE__) retourne le chemin du dossier contenant le fichier actuel."
                },
                {
                    question: "Quelle fonction permet de vérifier si une classe existe ?",
                    options: ["class_exists()", "is_class()", "exist_class()", "check_class()"],
                    correctIndex: 0,
                    explanation: "class_exists('NomClasse') retourne true si la classe est définie ou peut être chargée via autoload."
                },
                {
                    question: "Quelle fonction retourne le timestamp actuel ?",
                    options: ["time()", "now()", "get_time()", "date('U')"],
                    correctIndex: 0,
                    explanation: "time() retourne le timestamp Unix actuel (secondes depuis le 1er janvier 1970)."
                },
                {
                    question: "Quelle fonction permet de générer un hachage sécurisé pour un mot de passe ?",
                    options: ["md5()", "sha1()", "password_hash()", "crypt()"],
                    correctIndex: 2,
                    explanation: "password_hash($password, PASSWORD_DEFAULT) génère un hachage sécurisé avec bcrypt. À utiliser toujours pour les mots de passe."
                },
                {
                    question: "Quelle fonction permet de vérifier un mot de passe haché ?",
                    options: ["password_verify()", "check_password()", "verify_hash()", "match_password()"],
                    correctIndex: 0,
                    explanation: "password_verify($password, $hash) compare un mot de passe en clair avec son hachage. Retourne true/false."
                },
                {
                    question: "Quelle fonction permet de supprimer les espaces en début et fin de chaîne ?",
                    options: ["trim()", "strip()", "clean()", "remove_spaces()"],
                    correctIndex: 0,
                    explanation: "trim() supprime les espaces (et autres caractères) en début et fin de chaîne. Idéal pour nettoyer les formulaires."
                },
                {
                    question: "Quelle fonction permet d'inclure un fichier une seule fois ?",
                    options: ["include", "require", "include_once", "once_include()"],
                    correctIndex: 2,
                    explanation: "include_once évite d'inclure plusieurs fois le même fichier, même si appelé plusieurs fois. Utile pour les fonctions."
                },
                {
                    question: "Quelle fonction retourne le numéro de ligne courant dans un fichier ?",
                    options: ["line()", "current_line()", "__LINE__", "get_line()"],
                    correctIndex: 2,
                    explanation: "__LINE__ est une constante magique qui contient le numéro de la ligne courante dans le fichier."
                },
                {
                    question: "Quelle fonction permet de trier un tableau par clé ?",
                    options: ["sort()", "ksort()", "asort()", "krsort()"],
                    correctIndex: 1,
                    explanation: "ksort() trie un tableau par clé, en conservant les associations clé-valeur. krsort() trie en ordre inverse."
                },
                {
                    question: "Quelle fonction retourne le nombre de caractères d'une chaîne en UTF-8 ?",
                    options: ["strlen()", "strsize()", "mb_strlen()", "utf8len()"],
                    correctIndex: 2,
                    explanation: "mb_strlen($str, 'UTF-8') compte correctement les caractères Unicode. strlen() compte les octets."
                },
                {
                    question: "Quelle fonction permet d'envoyer des en-têtes HTTP en PHP ?",
                    options: ["send_header()", "header()", "http_header()", "set_header()"],
                    correctIndex: 1,
                    explanation: "header('Content-Type: application/json') envoie un en-tête HTTP. Doit être appelée avant tout affichage."
                },
                {
                    question: "Quel est le bon moyen de déclarer une fonction avec un paramètre optionnel ?",
                    options: ["function f($x = null) {}", "function f($x?) {}", "function f(optional $x) {}", "function f(?$x) {}"],
                    correctIndex: 0,
                    explanation: "En PHP, on donne une valeur par défaut : function f($x = 'valeur') {}"
                },
                {
                    question: "Quelle fonction permet de créer un répertoire ?",
                    options: ["make_dir()", "create_dir()", "mkdir()", "new_dir()"],
                    correctIndex: 2,
                    explanation: "mkdir('nom_du_dossier') crée un nouveau répertoire. Attention aux permissions."
                },
                {
                    question: "Quelle fonction permet de vérifier si une constante est définie ?",
                    options: ["defined()", "is_defined()", "check_const()", "exist_const()"],
                    correctIndex: 0,
                    explanation: "defined('NOM_CONST') retourne true si la constante est définie, même si sa valeur est null."
                },
                {
                    question: "Quelle fonction retourne le nom du répertoire courant ?",
                    options: ["getcwd()", "dirname()", "current_dir()", "folder()"],
                    correctIndex: 0,
                    explanation: "getcwd() (get current working directory) retourne le chemin absolu du répertoire courant."
                },
                {
                    question: "Quelle fonction permet de convertir un tableau en JSON ?",
                    options: ["to_json()", "json_encode()", "array_to_json()", "export_json()"],
                    correctIndex: 1,
                    explanation: "json_encode($tableau) retourne une chaîne JSON. Idéal pour les APIs."
                },
                {
                    question: "Quelle fonction permet de forcer le téléchargement d'un fichier ?",
                    options: ["download()", "header('Content-Disposition: attachment')", "force_download()", "send_file()"],
                    correctIndex: 1,
                    explanation: "Envoyer l'en-tête 'Content-Disposition: attachment' force le navigateur à télécharger le fichier au lieu de l'afficher."
                },
                {
                    question: "Quelle fonction retourne le type MIME d'un fichier ?",
                    options: ["mime_content_type()", "finfo_file()", "get_mime()", "file_type()"],
                    correctIndex: 1,
                    explanation: "finfo_file() est plus fiable que mime_content_type(), qui est obsolète."
                },
                {
                    question: "Quelle fonction permet de déclarer une interface en PHP ?",
                    options: ["interface", "class interface", "abstract interface", "new interface"],
                    correctIndex: 0,
                    explanation: "On utilise le mot-clé 'interface' pour définir une interface. Les classes l'implémentent avec 'implements'."
                },
                {
                    question: "Quelle fonction permet de vérifier si une méthode existe dans un objet ?",
                    options: ["method_exists()", "function_exists()", "has_method()", "is_callable()"],
                    correctIndex: 0,
                    explanation: "method_exists($objet, 'nomMethode') vérifie si la méthode est définie dans la classe ou ses parents."
                },
                {
                    question: "Quelle fonction permet de lancer une exception en PHP ?",
                    options: ["throw new Exception()", "raise Exception()", "error()", "exception()"],
                    correctIndex: 0,
                    explanation: "throw new Exception('message') permet de lever une exception. À attraper avec try/catch."
                },
                {
                    question: "Quelle fonction retourne le chemin absolu d'un fichier ?",
                    options: ["realpath()", "abs_path()", "fullpath()", "get_real_path()"],
                    correctIndex: 0,
                    explanation: "realpath() résout les liens symboliques et retourne le chemin absolu canonique."
                },
                {
                    question: "Quelle fonction permet de limiter l'exécution d'un script à un certain temps ?",
                    options: ["set_timeout()", "max_time()", "set_time_limit()", "limit_time()"],
                    correctIndex: 2,
                    explanation: "set_time_limit(30) limite l'exécution à 30 secondes. Peut être désactivé par la configuration serveur."
                },
                {
                    question: "Quelle fonction permet de vider le tampon de sortie ?",
                    options: ["ob_flush()", "flush()", "clear_buffer()", "output_flush()"],
                    correctIndex: 0,
                    explanation: "ob_flush() vide le tampon de sortie créé par ob_start(). flush() envoie les données au navigateur."
                },
                {
                    question: "Quelle fonction retourne le nombre de lignes affectées par une requête SQL ?",
                    options: ["count_rows()", "affected_rows()", "mysqli_affected_rows()", "num_rows()"],
                    correctIndex: 2,
                    explanation: "mysqli_affected_rows() retourne le nombre de lignes modifiées par INSERT, UPDATE ou DELETE."
                },
                {
                    question: "Quelle fonction permet de démarrer une session sécurisée ?",
                    options: ["session_start_secure()", "session_start()", "secure_session()", "start_secure_session()"],
                    correctIndex: 1,
                    explanation: "session_start() est la fonction de base. Pour la sécuriser, configurez session.cookie_httponly et session.cookie_secure."
                },
                {
                    question: "Quelle fonction permet de supprimer un fichier ?",
                    options: ["delete_file()", "remove()", "unlink()", "rm()"],
                    correctIndex: 2,
                    explanation: "unlink('fichier.txt') supprime un fichier. Attention : pas de corbeille, suppression définitive."
                },
                {
                    question: "Quelle fonction retourne le nom de la classe d'un objet ?",
                    options: ["get_class()", "class_name()", "classname()", "object_class()"],
                    correctIndex: 0,
                    explanation: "get_class($objet) retourne le nom de la classe. Utile pour le débogage et la réflexion."
                },
                {
                    question: "Quelle fonction permet de vérifier si une fonction existe ?",
                    options: ["function_exists()", "is_function()", "exist_func()", "check_function()"],
                    correctIndex: 0,
                    explanation: "function_exists('nomFonction') retourne true si la fonction est définie (y compris en interne)."
                },
                {
                    question: "Quelle fonction permet de définir un cookie en PHP ?",
                    options: ["set_cookie()", "cookie()", "setcookie()", "new_cookie()"],
                    correctIndex: 2,
                    explanation: "setcookie('nom', 'valeur', time()+3600) définit un cookie. Doit être appelée avant tout affichage."
                },
                {
                    question: "Quelle fonction retourne le contenu d'un fichier en une seule chaîne ?",
                    options: ["read_file()", "file_get_contents()", "get_file()", "load_file()"],
                    correctIndex: 1,
                    explanation: "file_get_contents('fichier.txt') lit tout le fichier en une chaîne. Très efficace."
                },
                {
                    question: "Quelle fonction permet de remplacer toutes les occurrences d'une chaîne ?",
                    options: ["str_replace()", "replace()", "str_swap()", "change()"],
                    correctIndex: 0,
                    explanation: "str_replace('ancien', 'nouveau', $chaine) remplace toutes les occurrences. Insensible à la casse."
                },
                {
                    question: "Quelle fonction retourne le nombre de clés dans un tableau associatif ?",
                    options: ["count()", "array_count()", "keys_count()", "sizeof()"],
                    correctIndex: 0,
                    explanation: "count() fonctionne aussi bien sur les tableaux numériques que sur les tableaux associatifs."
                },
                {
                    question: "Quelle fonction permet de créer une classe anonyme en PHP 7+ ?",
                    options: ["new class {}", "anonymous class {}", "class() {}", "new Anonymous()"],
                    correctIndex: 0,
                    explanation: "new class { public $prop; }; permet de créer une classe anonyme, utile pour les mocks ou les retours temporaires."
                }
            ],
            bdd: [
                {
                    question: "Qu'est-ce qu'une clé primaire dans une base de données ?",
                    options: [
                        "Une clé qui permet d'accéder rapidement aux données",
                        "Un identifiant unique pour chaque enregistrement dans une table",
                        "Une clé qui lie plusieurs tables ensemble",
                        "Un mot de passe pour accéder à la base de données"
                    ],
                    correctIndex: 1,
                    explanation: "Une clé primaire est un identifiant unique qui distingue chaque enregistrement dans une table. Elle ne peut pas contenir de valeurs NULL et doit être unique."
                },
                {
                    question: "Quelle est la forme normale qui élimine la redondance transitive ?",
                    options: ["1NF", "2NF", "3NF", "BCNF"],
                    correctIndex: 2,
                    explanation: "La troisième forme normale (3NF) élimine la redondance transitive en s'assurant qu'aucun attribut non-clé ne dépend d'un autre attribut non-clé."
                },
                {
                    question: "Quel type de relation existe lorsqu'un enregistrement d'une table A est lié à plusieurs enregistrements d'une table B ?",
                    options: ["Relation un-à-un", "Relation un-à-plusieurs", "Relation plusieurs-à-plusieurs", "Relation hiérarchique"],
                    correctIndex: 1,
                    explanation: "Une relation un-à-plusieurs (ou plusieurs-à-un) est la plus courante, où un enregistrement d'une table peut être associé à plusieurs enregistrements d'une autre table."
                },
                {
                    question: "Qu'est-ce qu'une transaction ACID en base de données ?",
                    options: [
                        "Une transaction rapide et efficace",
                        "Une transaction qui garantit l'intégrité des données",
                        "Une transaction qui utilise peu de ressources",
                        "Une transaction qui s'exécute en parallèle"
                    ],
                    correctIndex: 1,
                    explanation: "ACID signifie Atomicité, Cohérence, Isolation, Durabilité. Ces propriétés garantissent que les transactions sont traitées de manière fiable et maintiennent l'intégrité des données."
                },
                {
                    question: "Qu'est-ce qu'un index en base de données ?",
                    options: [
                        "Une table de correspondance pour accélérer les recherches",
                        "Un résumé des données importantes",
                        "Une liste de tous les enregistrements d'une table",
                        "Un moyen de compresser les données"
                    ],
                    correctIndex: 0,
                    explanation: "Un index est une structure de données qui améliore la vitesse des opérations de recherche sur une table. Il fonctionne comme un index de livre, permettant de trouver rapidement des données sans parcourir toute la table."
                },
                {
                    question: "Quelle est la première forme normale (1NF) ?",
                    options: [
                        "Toutes les colonnes doivent être atomiques (valeur unique)",
                        "Pas de doublons",
                        "Toutes les clés doivent être primaires",
                        "Toutes les colonnes doivent être indexées"
                    ],
                    correctIndex: 0,
                    explanation: "La 1NF exige que chaque colonne contienne des valeurs atomiques (non composées) et que chaque ligne soit unique."
                },
                {
                    question: "Quelle forme normale élimine les dépendances partielles ?",
                    options: ["1NF", "2NF", "3NF", "4NF"],
                    correctIndex: 1,
                    explanation: "La 2NF élimine les dépendances partielles : aucun attribut non-clé ne doit dépendre d'une partie de la clé primaire composée."
                },
                {
                    question: "Qu'est-ce qu'une clé étrangère ?",
                    options: [
                        "Un index sur une colonne",
                        "Une colonne qui fait référence à la clé primaire d'une autre table",
                        "Une colonne cryptée",
                        "Une colonne calculée"
                    ],
                    correctIndex: 1,
                    explanation: "Une clé étrangère établit une relation entre deux tables en faisant référence à la clé primaire d'une autre table, assurant l'intégrité référentielle."
                },
                {
                    question: "Quel type de relation nécessite une table de jointure ?",
                    options: ["Un-à-un", "Un-à-plusieurs", "Plusieurs-à-plusieurs", "Hiérarchique"],
                    correctIndex: 2,
                    explanation: "La relation plusieurs-à-plusieurs ne peut pas être modélisée directement : elle nécessite une table d'association (de jointure) avec deux clés étrangères."
                },
                {
                    question: "Qu'est-ce que l'intégrité référentielle ?",
                    options: [
                        "Les données sont chiffrées",
                        "Les relations entre tables sont maintenues",
                        "Les index sont valides",
                        "Les utilisateurs sont authentifiés"
                    ],
                    correctIndex: 1,
                    explanation: "L'intégrité référentielle garantit que les clés étrangères pointent vers des clés primaires existantes et empêche les références orphelines."
                },
                {
                    question: "Quel niveau d'isolation permet les lectures non validées (dirty reads) ?",
                    options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
                    correctIndex: 0,
                    explanation: "Read Uncommitted est le niveau le plus faible : il permet de lire des données modifiées mais non validées (dirty reads)."
                },
                {
                    question: "Quel niveau d'isolation est le plus strict ?",
                    options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
                    correctIndex: 3,
                    explanation: "Serializable empêche complètement les anomalies (dirty reads, non-repeatable reads, phantoms) en verrouillant tout le jeu de données."
                },
                {
                    question: "Quelle anomalie survient quand une ligne lue deux fois dans une transaction donne des résultats différents ?",
                    options: ["Lecture non répétable", "Phantom", "Écriture perdue", "Lecture sale"],
                    correctIndex: 0,
                    explanation: "Un non-repeatable read (lecture non répétable) se produit quand une transaction lit deux fois la même ligne et obtient des valeurs différentes."
                },
                {
                    question: "Quelle anomalie survient quand une transaction lit de nouvelles lignes insérées par une autre transaction ?",
                    options: ["Phantom", "Dirty Read", "Deadlock", "Lost Update"],
                    correctIndex: 0,
                    explanation: "Un phantom read survient quand une requête retourne de nouvelles lignes lors d'une deuxième exécution, à cause d'une insertion concurrente."
                },
                {
                    question: "Qu'est-ce qu'un SGBD ?",
                    options: [
                        "Système de Gestion de Base de Données",
                        "Système de Gravité Binaire Distribué",
                        "Serveur de Gestion de Données",
                        "Système Général de Base de données"
                    ],
                    correctIndex: 0,
                    explanation: "Un SGBD (ex: MySQL, PostgreSQL, Oracle) gère la création, la modification, la requête et la sécurité des bases de données."
                },
                {
                    question: "Quel modèle de base de données est basé sur des tables et des relations ?",
                    options: ["Relationnel", "Hiérarchique", "Réseau", "Document"],
                    correctIndex: 0,
                    explanation: "Le modèle relationnel, introduit par Codd, organise les données en tables (relations) avec des lignes (tuples) et des colonnes (attributs)."
                },
                {
                    question: "Qu'est-ce qu'un schéma de base de données ?",
                    options: [
                        "Un plan de sauvegarde",
                        "La structure logique de la base (tables, colonnes, contraintes)",
                        "Un diagramme UML",
                        "Un fichier de configuration"
                    ],
                    correctIndex: 1,
                    explanation: "Le schéma décrit la structure de la base : tables, colonnes, types, clés, contraintes, mais pas les données elles-mêmes."
                },
                {
                    question: "Quelle opération combine deux tables en prenant toutes les lignes possibles ?",
                    options: ["Produit cartésien", "Jointure", "Union", "Intersection"],
                    correctIndex: 0,
                    explanation: "Le produit cartésien (CROSS JOIN) associe chaque ligne de la première table avec chaque ligne de la seconde."
                },
                {
                    question: "Quelle opération retourne les lignes communes à deux tables ?",
                    options: ["Union", "Intersection", "Différence", "Jointure"],
                    correctIndex: 1,
                    explanation: "L'intersection (via INNER JOIN ou WHERE) retourne les lignes présentes dans les deux tables selon une condition."
                },
                {
                    question: "Quelle opération retourne toutes les lignes de deux tables sans doublons ?",
                    options: ["Union", "Concaténation", "Jointure", "Merge"],
                    correctIndex: 0,
                    explanation: "UNION combine les résultats de deux requêtes et supprime les doublons. UNION ALL les conserve."
                },
                {
                    question: "Qu'est-ce qu'une vue (view) en base de données ?",
                    options: [
                        "Une copie de sauvegarde",
                        "Une requête stockée qui apparaît comme une table virtuelle",
                        "Un index spécial",
                        "Un journal de modification"
                    ],
                    correctIndex: 1,
                    explanation: "Une vue est une requête enregistrée qui peut être interrogée comme une table. Elle n'a pas de données propres."
                },
                {
                    question: "Quel type de sauvegarde copie uniquement les données modifiées depuis la dernière sauvegarde ?",
                    options: ["Complète", "Différentielle", "Incrementale", "Snapshot"],
                    correctIndex: 2,
                    explanation: "La sauvegarde incrémentielle copie seulement les blocs modifiés depuis la dernière sauvegarde (complète ou incrémentielle)."
                },
                {
                    question: "Quel type de sauvegarde copie toutes les données, quelle que soit leur modification ?",
                    options: ["Complète", "Incrementale", "Différentielle", "Transactionnelle"],
                    correctIndex: 0,
                    explanation: "La sauvegarde complète copie l'intégralité de la base. Elle est lente mais simple à restaurer."
                },
                {
                    question: "Quel concept garantit que toutes les opérations d'une transaction sont exécutées ou aucune ?",
                    options: ["Atomicité", "Cohérence", "Isolation", "Durabilité"],
                    correctIndex: 0,
                    explanation: "L'atomicité (A de ACID) garantit que la transaction est indivisible : tout ou rien."
                },
                {
                    question: "Quel concept garantit qu'une transaction amène la base d'un état cohérent à un autre ?",
                    options: ["Cohérence", "Atomicité", "Isolation", "Durabilité"],
                    correctIndex: 0,
                    explanation: "La cohérence (C de ACID) garantit que les règles d'intégrité (clés, contraintes) sont respectées avant et après la transaction."
                },
                {
                    question: "Quel concept garantit qu'une transaction validée ne sera pas perdue, même en cas de panne ?",
                    options: ["Durabilité", "Atomicité", "Cohérence", "Isolation"],
                    correctIndex: 0,
                    explanation: "La durabilité (D de ACID) garantit que les modifications sont écrites de façon permanente (ex: sur disque)."
                },
                {
                    question: "Quel type de modèle de données est utilisé par MongoDB ?",
                    options: ["Relationnel", "Document", "Graph", "Clé-valeur"],
                    correctIndex: 1,
                    explanation: "MongoDB utilise un modèle de documents (format BSON, similaire à JSON), adapté aux données semi-structurées."
                },
                {
                    question: "Qu'est-ce qu'une base de données NoSQL ?",
                    options: [
                        "Une base sans SQL",
                        "Un système de base de données non relationnel, souvent sans schéma fixe",
                        "Une base de données obsolète",
                        "Une base de données sécurisée"
                    ],
                    correctIndex: 1,
                    explanation: "NoSQL désigne des bases non relationnelles (document, clé-valeur, graphe, colonne) souvent évolutives et sans schéma rigide."
                },
                {
                    question: "Quel type de base de données est optimisé pour les relations complexes (amis, réseaux) ?",
                    options: ["Relationnelle", "Document", "Graphe", "Colonne"],
                    correctIndex: 2,
                    explanation: "Les bases de données de graphe (ex: Neo4j) sont conçues pour modéliser et interroger des relations complexes entre entités."
                },
                {
                    question: "Quel type de base de données est optimisé pour les grandes quantités de données historisées ?",
                    options: ["Relationnelle", "Temps réel", "Série temporelle", "Document"],
                    correctIndex: 2,
                    explanation: "Les bases de données de séries temporelles (ex: InfluxDB) sont optimisées pour stocker et interroger des données indexées par temps (capteurs, métriques)."
                },
                {
                    question: "Qu'est-ce qu'un déclencheur (trigger) en base de données ?",
                    options: [
                        "Un index automatique",
                        "Un événement qui démarre une sauvegarde",
                        "Une action automatique exécutée en réponse à une modification",
                        "Un mot de passe temporaire"
                    ],
                    correctIndex: 2,
                    explanation: "Un trigger s'exécute automatiquement avant ou après un INSERT, UPDATE ou DELETE, pour appliquer des règles métier ou journaliser."
                },
                {
                    question: "Qu'est-ce qu'une procédure stockée ?",
                    options: [
                        "Un fichier de sauvegarde",
                        "Un programme SQL stocké dans la base et exécutable",
                        "Un index persistant",
                        "Un journal de transactions"
                    ],
                    correctIndex: 1,
                    explanation: "Une procédure stockée est un bloc de code SQL (avec paramètres) stocké côté serveur et appelable via CALL ou EXEC."
                },
                {
                    question: "Quel type de relation lie une table à elle-même ?",
                    options: ["Auto-relation", "Relation récursive", "Relation hiérarchique", "Les trois"],
                    correctIndex: 3,
                    explanation: "Une relation récursive (ex: employé → manager) lie une table à elle-même via une clé étrangère pointant vers sa propre clé primaire."
                },
                {
                    question: "Quel type de clé est utilisée pour trier physiquement les données sur disque ?",
                    options: ["Clé primaire", "Index", "Clé de hachage", "Clé cluster"],
                    correctIndex: 3,
                    explanation: "La clé cluster (ou index clusterisé) détermine l'ordre physique des lignes dans la table. Une table n'en a qu'une."
                },
                {
                    question: "Quel type d'index permet des recherches rapides par plage de valeurs ?",
                    options: ["Index B-Tree", "Index de hachage", "Index bitmap", "Index full-text"],
                    correctIndex: 0,
                    explanation: "L'index B-Tree (ou B+Tree) est idéal pour les recherches par plage (BETWEEN, >, <) et les tris."
                },
                {
                    question: "Quel type d'index est optimal pour les colonnes à faible cardinalité ?",
                    options: ["Index bitmap", "Index B-Tree", "Index full-text", "Index de hachage"],
                    correctIndex: 0,
                    explanation: "L'index bitmap utilise un bit par ligne et valeur, très efficace pour les colonnes comme 'genre' ou 'statut'."
                },
                {
                    question: "Quel type d'index est utilisé pour les recherches de texte libre ?",
                    options: ["Full-text", "B-Tree", "Hash", "Bitmap"],
                    correctIndex: 0,
                    explanation: "L'index full-text permet des recherches complexes sur du texte (mots-clés, proximité, synonymes)."
                },
                {
                    question: "Qu'est-ce qu'une base de données en mémoire ?",
                    options: [
                        "Une base stockée sur disque dur",
                        "Une base qui utilise uniquement la RAM",
                        "Une base de test",
                        "Une base sans persistance"
                    ],
                    correctIndex: 1,
                    explanation: "Une base en mémoire (ex: Redis, MemSQL) stocke les données en RAM pour des performances extrêmes, avec ou sans persistance."
                },
                {
                    question: "Qu'est-ce que la réplication en base de données ?",
                    options: [
                        "Copie des données vers un autre format",
                        "Copie des données vers un autre serveur pour disponibilité ou lecture",
                        "Compression des données",
                        "Chiffrement des données"
                    ],
                    correctIndex: 1,
                    explanation: "La réplication copie automatiquement les données d'une base source vers une ou plusieurs bases cibles, pour la tolérance aux pannes ou la lecture distribuée."
                },
                {
                    question: "Qu'est-ce que le partitionnement ?",
                    options: [
                        "Diviser une table en plusieurs fichiers",
                        "Diviser une table en segments logiques (par clé, plage, hachage)",
                        "Compresser une table",
                        "Créer des index multiples"
                    ],
                    correctIndex: 1,
                    explanation: "Le partitionnement divise une grande table en parties plus petites pour améliorer les performances et la gestion."
                },
                {
                    question: "Quel type de partitionnement divise les données par plage de valeurs ?",
                    options: ["Par hachage", "Par liste", "Par plage", "Par clé"],
                    correctIndex: 2,
                    explanation: "Le partitionnement par plage (RANGE) divise les données selon des intervalles (ex: par année, par tranche de salaire)."
                },
                {
                    question: "Quel type de partitionnement divise les données par fonction de hachage ?",
                    options: ["Par hachage", "Par plage", "Par liste", "Par clé"],
                    correctIndex: 0,
                    explanation: "Le partitionnement par hachage distribue les données uniformément selon une fonction de hachage sur la clé de partition."
                },
                {
                    question: "Qu'est-ce que l'optimisation de requête ?",
                    options: [
                        "Supprimer les requêtes inutiles",
                        "Améliorer l'efficacité d'exécution d'une requête",
                        "Changer le schéma",
                        "Compresser les données"
                    ],
                    correctIndex: 1,
                    explanation: "L'optimiseur de requête choisit le meilleur plan d'exécution (index, jointures, ordre) pour minimiser le temps d'exécution."
                },
                {
                    question: "Quel outil permet d'analyser le plan d'exécution d'une requête ?",
                    options: ["EXPLAIN", "ANALYZE", "PROFILE", "TRACE"],
                    correctIndex: 0,
                    explanation: "EXPLAIN SELECT ... montre le plan choisi par l'optimiseur : quel index est utilisé, ordre des jointures, etc."
                },
                {
                    question: "Qu'est-ce qu'un deadlock (interblocage) ?",
                    options: [
                        "Un serveur qui plante",
                        "Deux transactions qui s'attendent mutuellement",
                        "Une requête trop longue",
                        "Un index corrompu"
                    ],
                    correctIndex: 1,
                    explanation: "Un deadlock se produit quand deux transactions se bloquent mutuellement en attendant un verrou détenu par l'autre."
                },
                {
                    question: "Quel mécanisme est utilisé pour éviter les accès concurrents incohérents ?",
                    options: ["Verrous", "Transactions", "Indexes", "Backups"],
                    correctIndex: 0,
                    explanation: "Les verrous (locks) empêchent plusieurs transactions d'accéder aux mêmes données en conflit."
                },
                {
                    question: "Qu'est-ce qu'un entrepôt de données (data warehouse) ?",
                    options: [
                        "Un serveur de sauvegarde",
                        "Une base optimisée pour l'analyse et la BI",
                        "Une base transactionnelle",
                        "Un cache de données"
                    ],
                    correctIndex: 1,
                    explanation: "Un data warehouse centralise des données historisées et transformées pour l'analyse, la reporting et la BI."
                },
                {
                    question: "Qu'est-ce que l'ETL ?",
                    options: [
                        "Extraire, Transférer, Lire",
                        "Extraire, Transformer, Charger",
                        "Exporter, Traiter, Lier",
                        "Encoder, Transmettre, Loguer"
                    ],
                    correctIndex: 1,
                    explanation: "ETL (Extract, Transform, Load) est le processus de chargement de données depuis des sources vers un entrepôt de données."
                },
                {
                    question: "Qu'est-ce que la normalisation ?",
                    options: [
                        "Compresser les données",
                        "Structurer la base pour réduire la redondance",
                        "Chiffrer les données",
                        "Optimiser les performances"
                    ],
                    correctIndex: 1,
                    explanation: "La normalisation organise les données en tables liées pour minimiser la redondance et améliorer l'intégrité."
                },
                {
                    question: "Qu'est-ce que la dénormalisation ?",
                    options: [
                        "Supprimer les données",
                        "Ajouter de la redondance pour améliorer les performances",
                        "Effacer les index",
                        "Supprimer les relations"
                    ],
                    correctIndex: 1,
                    explanation: "La dénormalisation ajoute intentionnellement de la redondance (ex: colonnes calculées) pour éviter des jointures coûteuses."
                },
                {
                    question: "Quel type de modèle est utilisé pour représenter les données sous forme d'entités et de relations ?",
                    options: ["Modèle entité-association", "Modèle relationnel", "Modèle logique", "Les trois"],
                    correctIndex: 3,
                    explanation: "Le modèle entité-association (MEA) est un outil de conception. Le modèle relationnel en est une implémentation. Le modèle logique précise la structure."
                },
                {
                    question: "Qu'est-ce qu'une contrainte CHECK ?",
                    options: [
                        "Un index de vérification",
                        "Une règle qui valide la valeur d'une colonne",
                        "Un trigger automatique",
                        "Un journal d'erreurs"
                    ],
                    correctIndex: 1,
                    explanation: "Une contrainte CHECK impose une condition sur les valeurs d'une colonne (ex: âge >= 0)."
                },
                {
                    question: "Quel type de base de données est optimisé pour les opérations en temps réel ?",
                    options: ["OLAP", "OLTP", "Data Warehouse", "NoSQL"],
                    correctIndex: 1,
                    explanation: "OLTP (Online Transaction Processing) est conçu pour de nombreuses transactions courtes et rapides (ex: système bancaire)."
                },
                {
                    question: "Quel type de base de données est optimisé pour l'analyse ?",
                    options: ["OLTP", "OLAP", "SGBDR", "In-memory"],
                    correctIndex: 1,
                    explanation: "OLAP (Online Analytical Processing) est conçu pour des requêtes complexes sur de grandes quantités de données historisées."
                },
                {
                    question: "Qu'est-ce que la concurrence en base de données ?",
                    options: [
                        "Compétition entre bases",
                        "Accès simultané de plusieurs utilisateurs à la même donnée",
                        "Sauvegarde simultanée",
                        "Réplication en temps réel"
                    ],
                    correctIndex: 1,
                    explanation: "La concurrence se produit quand plusieurs transactions accèdent aux mêmes données en même temps, nécessitant un mécanisme d'isolation."
                },
                {
                    question: "Quel type de verrou empêche toute modification d'une ligne ?",
                    options: ["Verrou partagé", "Verrou exclusif", "Verrou de lecture", "Verrou de schema"],
                    correctIndex: 1,
                    explanation: "Un verrou exclusif (X) est posé lors d'une modification (INSERT, UPDATE, DELETE) et bloque les autres modifications et lectures (selon isolation)."
                },
                {
                    question: "Quel type de verrou permet la lecture mais pas la modification ?",
                    options: ["Verrou partagé", "Verrou exclusif", "Verrou de schema", "Verrou de table"],
                    correctIndex: 0,
                    explanation: "Un verrou partagé (S) permet à plusieurs transactions de lire une ligne, mais empêche toute modification."
                }
            ]
        
  };

  const subjects = [
    { id: 'html', name: 'HTML', icon: Globe, color: 'from-orange-500 to-red-600', description: 'Structure et éléments HTML' },
    { id: 'css', name: 'CSS', icon: Layout, color: 'from-blue-500 to-indigo-600', description: 'Styles et mise en forme' },
    { id: 'java', name: 'Java', icon: Code, color: 'from-red-500 to-pink-600', description: 'Programmation orientée objet' },
    { id: 'poo', name: 'POO', icon: Users, color: 'from-purple-500 to-violet-600', description: 'Concepts de la POO' },
    { id: 'uml', name: 'UML', icon: Layers, color: 'from-green-500 to-emerald-600', description: 'Modélisation et diagrammes' },
    { id: 'sql', name: 'SQL', icon: Database, color: 'from-teal-500 to-cyan-600', description: 'Requêtes et bases de données' },
    { id: 'mysql', name: 'MySQL', icon: Database, color: 'from-yellow-500 to-orange-600', description: 'Système de gestion MySQL' },
    { id: 'php', name: 'PHP', icon: FileCode, color: 'from-indigo-500 to-purple-600', description: 'Développement web côté serveur' },
    { id: 'bdd', name: 'Bases de Données', icon: BookOpen, color: 'from-pink-500 to-rose-600', description: 'Concepts et théorie des BDD' }
  ];

  const currentQuestions = allQuestions[currentSubject] || [];

  useEffect(() => {
    if (currentSubject) {
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setScore(0);
      setQuizCompleted(false);
      setUserAnswers(new Array(currentQuestions.length).fill(null));
    }
  }, [currentSubject, currentQuestions.length]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestionIndex] = selectedAnswer;
    setUserAnswers(newUserAnswers);
    
    if (selectedAnswer === currentQuestions[currentQuestionIndex].correctIndex) {
      setScore(score + 1);
    }
    
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
    setUserAnswers(new Array(currentQuestions.length).fill(null));
  };

  const handleBackToHome = () => {
    setCurrentSubject('');
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
    setUserAnswers([]);
  };

  const getScoreColor = () => {
    const percentage = (score / currentQuestions.length) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = () => {
    const percentage = (score / currentQuestions.length) * 100;
    if (percentage === 100) return 'Parfait ! Vous maîtrisez parfaitement le sujet !';
    if (percentage >= 80) return 'Excellent ! Très bonne maîtrise du sujet !';
    if (percentage >= 60) return 'Bien ! Continuez vos efforts !';
    if (percentage >= 40) return 'Moyen. Il y a encore du travail à faire.';
    return 'Vous devriez réviser davantage ce sujet.';
  };

  if (!currentSubject) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <Brain className="w-16 h-16 text-indigo-600 mr-4" />
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
                Quiz<span className="text-indigo-600">Master</span>
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Testez vos connaissances en programmation et développement web avec nos quiz interactifs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {subjects.map((subject) => {
              const IconComponent = subject.icon;
              return (
                <div
                  key={subject.id}
                  onClick={() => setCurrentSubject(subject.id)}
                  className="group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:-translate-y-2"
                >
                  <div className={`bg-gradient-to-br ${subject.color} p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300`}>
                    <div className="text-white">
                      <IconComponent className="w-12 h-12 mb-4 mx-auto group-hover:scale-110 transition-transform duration-300" />
                      <h3 className="text-2xl font-bold text-center mb-2">{subject.name}</h3>
                      <p className="text-center text-white/90 text-sm mb-4">{subject.description}</p>
                      <div className="text-center">
                        <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                          {allQuestions[subject.id]?.length || 0} questions
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
              <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Comment ça marche ?</h2>
              <div className="text-left space-y-3 text-gray-600">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-indigo-600 font-bold">1</span>
                  </div>
                  <span>Choisissez un sujet qui vous intéresse</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-indigo-600 font-bold">2</span>
                  </div>
                  <span>Répondez aux questions à choix multiples</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-indigo-600 font-bold">3</span>
                  </div>
                  <span>Découvrez les explications détaillées</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-indigo-600 font-bold">4</span>
                  </div>
                  <span>Consultez votre score final et progressez !</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    const subject = subjects.find(s => s.id === currentSubject);
    const percentage = Math.round((score / currentQuestions.length) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
          <div className="text-center">
            <Trophy className={`w-20 h-20 mx-auto mb-6 ${percentage >= 80 ? 'text-yellow-500' : percentage >= 60 ? 'text-gray-400' : 'text-gray-300'}`} />
            
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Terminé !</h2>
            <h3 className="text-xl text-gray-600 mb-6">Sujet : {subject?.name}</h3>
            
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-6 mb-8">
              <div className="text-6xl font-bold mb-2">
                <span className={getScoreColor()}>{score}</span>
                <span className="text-gray-400">/{currentQuestions.length}</span>
              </div>
              <div className="text-2xl font-semibold text-gray-700 mb-2">{percentage}%</div>
              <p className="text-gray-600">{getScoreMessage()}</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-2xl font-bold text-green-600">{score}</div>
                <div className="text-sm text-green-700">Correctes</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-xl">
                <div className="text-2xl font-bold text-red-600">{currentQuestions.length - score}</div>
                <div className="text-sm text-red-700">Incorrectes</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-blue-600">{currentQuestions.length}</div>
                <div className="text-sm text-blue-700">Total</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRestart}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Recommencer le Quiz
              </button>
              <button
                onClick={handleBackToHome}
                className="px-8 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Choisir un Autre Sujet
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = currentQuestions[currentQuestionIndex];
  const subject = subjects.find(s => s.id === currentSubject);
  const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleBackToHome}
            className="px-4 py-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-gray-700 font-medium"
          >
            ← Retour
          </button>
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{subject?.name}</h1>
            <p className="text-gray-600">Question {currentQuestionIndex + 1} sur {currentQuestions.length}</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-gray-700">Score: {score}/{currentQuestionIndex + (showExplanation ? 1 : 0)}</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-full h-3 mb-8 shadow-inner">
          <div
            className="bg-gradient-to-r from-indigo-500 to-blue-600 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 max-w-4xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {currentQuestion.options.map((option, index) => {
              let buttonClass = "w-full p-4 text-left rounded-xl border-2 transition-all duration-300 ";
              
              if (showExplanation) {
                if (index === currentQuestion.correctIndex) {
                  buttonClass += "bg-green-100 border-green-300 text-green-800";
                } else if (index === selectedAnswer) {
                  buttonClass += "bg-red-100 border-red-300 text-red-800";
                } else {
                  buttonClass += "bg-gray-50 border-gray-200 text-gray-600";
                }
              } else {
                if (selectedAnswer === index) {
                  buttonClass += "bg-indigo-100 border-indigo-400 text-indigo-800 shadow-lg transform scale-105";
                } else {
                  buttonClass += "bg-gray-50 border-gray-200 text-gray-700 hover:bg-indigo-50 hover:border-indigo-200 hover:shadow-md";
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={buttonClass}
                  disabled={showExplanation}
                >
                  <div className="flex items-center">
                    <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="font-medium">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6 border border-blue-200">
              <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                <span className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm mr-3">
                  💡
                </span>
                Explication
              </h3>
              <p className="text-gray-700 leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-center">
            {!showExplanation ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl ${
                  selectedAnswer !== null
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Valider la Réponse
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {currentQuestionIndex < currentQuestions.length - 1 ? 'Question Suivante' : 'Voir les Résultats'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;