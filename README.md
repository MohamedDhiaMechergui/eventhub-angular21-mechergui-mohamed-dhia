# EventHub

Mini-projet Angular : catalogue des événements d'une association étudiante (liste, détails, filtre et favoris).

## Versions
- Angular 21
- Node.js 22

## Installation et lancement
    npm install
    npm start
Puis ouvrir http://localhost:4200

## Composants
- Header : titre et menu de navigation.
- EventList : liste des événements, filtre et compteur de favoris.
- EventCard : affiche un événement et le bouton favori.
- EventDetails : détail d'un événement selon l'id de l'URL.
- About : présentation (chargée en lazy loading).
- NotFound : page pour les adresses inconnues.

## Fonctionnalités
- Liste avec @for et @empty
- Filtre par catégorie et favoris avec les Signals
- Routage, page de détail et page 404

## Captures d'écran
![Liste](docs/liste.png)
![Favoris](docs/favoris.png)
![Détail](docs/detail.png)
![Page introuvable](docs/404.png)
