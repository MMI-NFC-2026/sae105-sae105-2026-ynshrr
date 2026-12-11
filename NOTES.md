# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

Je me suis appuyé sur les écrans Figma pour garder les mêmes couleurs, typographies et proportions, en commençant par le mobile. Le plus difficile a été de retrouver les bons espacements à partir de captures de tailles différentes. J’ai retenu qu’il faut comparer chaque page au modèle, pas seulement vérifier qu’elle s’affiche.

## Le HTML

J’ai organisé les pages avec des éléments adaptés à leur rôle : en-tête, navigation, contenu principal, sections et pied de page. Les fiches producteurs partagent une structure proche, avec des légendes pour les photos et des liens vers les autres pages. Pour le formulaire, chaque champ est associé à son libellé. J’ai appris que la structure HTML aide aussi à rendre le site plus accessible.

## Le CSS

J’ai utilisé des variables pour les couleurs, les espacements et les polices, puis des règles mobiles complétées par des ajustements pour les écrans plus larges. Les espacements de la page AMAP et les dimensions des fiches producteurs ont demandé plusieurs essais. J’ai retenu qu’on peut partager des règles entre pages sans oublier de vérifier le rendu de chacune.

## Le défi de ma charte

J’ai repris le rouge, le jaune et les tons neutres de la maquette, avec Barlow pour le texte et Barlow Condensed pour les titres. Le défi était de conserver une identité forte sans rendre les textes difficiles à lire. J’utilise donc le jaune surtout comme couleur d’accent et je garde des contrastes marqués pour les textes et les boutons.

## L’accessibilité

J’ai ajouté un lien d’évitement, des textes alternatifs pour les photos, des libellés de formulaire et des indications accessibles pour les commandes. La fenêtre photo peut se fermer et se parcourir au clavier ; le carrousel annonce aussi le producteur affiché. J’ai compris qu’une icône seule ne suffit pas toujours : les commandes doivent aussi avoir un nom compréhensible.

## Le poids des pages

J’ai utilisé le format AVIF pour plusieurs photos et le chargement différé pour les images de galerie. La vidéo de l’AMAP pèse environ 11 Mo : c’est la ressource à surveiller en priorité si le chargement est lent. Je retiens qu’il faut vérifier le poids des médias, pas seulement celui du HTML et du CSS.

## Le JavaScript

Le JavaScript sert à parcourir les photos en grand, à contrôler la vidéo de l’AMAP et à faire fonctionner le carrousel des producteurs. Le plus délicat a été de garder des commandes claires et de prévoir les erreurs de lecture de la vidéo. J’ai aussi appris à tenir compte des préférences de réduction des animations.

## L’IA

Je me suis servi d’une IA comme aide pour adapter le code aux captures et réutiliser des techniques vues en TP. Certaines modifications pouvaient s’éloigner du rendu Figma, donc je devais les vérifier dans le navigateur et corriger les espacements. J’ai retenu qu’il faut donner des consignes précises, relire le code proposé et tester le résultat plutôt que l’accepter sans vérification.
