import { Component, computed, signal } from '@angular/core';
import { EventItem } from '../event.model';
import { EventCard } from '../event-card/event-card';

export const EVENTS: EventItem[] = [
  { id: 1, title: 'Atelier TypeScript', category: 'Atelier', date: '2027-01-15', place: 'Campus', price: 0, imageUrl: 'assets/typescript.jpg', description: 'Découverte de TypeScript' },
  { id: 2, title: 'Atelier Git', category: 'Atelier', date: '2027-01-22', place: 'Salle B12', price: 15, imageUrl: 'assets/git.jpg', description: 'Les bases de Git et GitHub' },
  { id: 3, title: 'Conférence IA', category: 'Conférence', date: '2027-02-05', place: 'Amphi A', price: 0, imageUrl: 'assets/ia.jpg', description: 'Introduction à l’intelligence artificielle' },
  { id: 4, title: 'Conférence Cybersécurité', category: 'Conférence', date: '2027-02-18', place: 'Amphi B', price: 10, imageUrl: 'assets/securite.jpg', description: 'Protéger ses données' },
  { id: 5, title: 'Tournoi de football', category: 'Sport', date: '2027-03-06', place: 'Stade', price: 8, imageUrl: 'assets/football.jpg', description: 'Tournoi entre les classes' },
  { id: 6, title: 'Course solidaire', category: 'Sport', date: '2027-03-20', place: 'Parc', price: 3, imageUrl: 'assets/course.jpg', description: 'Course de 5 km pour une association' },
];

const savedFavorites = signal<number[]>([]);

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = signal<EventItem[]>(EVENTS);
  categories = ['Tous', 'Atelier', 'Conférence', 'Sport', 'Rencontre'];
  selectedCategory = signal('Tous');
  favorites = savedFavorites;

  filteredEvents = computed(() => {
    if (this.selectedCategory() === 'Tous') {
      return this.events();
    }
    return this.events().filter(e => e.category === this.selectedCategory());
  });

  toggleFavorite(id: number) {
    if (this.favorites().includes(id)) {
      this.favorites.update(list => list.filter(f => f !== id));
    } else {
      this.favorites.update(list => [...list, id]);
    }
  }
}
