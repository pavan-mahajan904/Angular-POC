import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Flight {
  id: string;
  flightNumber: string;
  shuttleDeparture: string;
  date: string;
  dayOfWeek: string;
}

export interface Destination {
  id: string;
  name: string;
  group: number;
}

export interface AirTag {
  id: string;
  despatchType: string;
  destination: string;
  flight: Flight;
  weight: number;
  sisDay: string;
  routing: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root',
})
export class FlightDataService {
  private flights: Flight[] = [
    { id: '1', flightNumber: 'ST1101', shuttleDeparture: '3:00:00 AM', date: '17th Nov', dayOfWeek: 'Friday' },
    { id: '2', flightNumber: 'ST1102', shuttleDeparture: '4:00:00 PM', date: '18th Nov', dayOfWeek: 'Saturday' },
    { id: '3', flightNumber: 'ST1102', shuttleDeparture: '4:00:00 PM', date: '19th Nov', dayOfWeek: 'Sunday' },
    { id: '4', flightNumber: 'ST1102', shuttleDeparture: '4:00:00 PM', date: '19th Nov', dayOfWeek: 'Sunday' },
  ];

  private destinations: Destination[] = [
    // Group 1 - Western Canada
    { id: '1', name: 'Vancouver', group: 1 },
    { id: '2', name: 'Victoria', group: 1 },
    { id: '3', name: 'Calgary', group: 1 },
    { id: '4', name: 'Edmonton', group: 1 },
    { id: '5', name: 'Saskatoon', group: 1 },
    { id: '6', name: 'Regina', group: 1 },
    { id: '7', name: 'Winnipeg', group: 1 },
    
    // Group 2 - Central Canada
    { id: '8', name: 'Toronto', group: 2 },
    { id: '9', name: 'Ottawa', group: 2 },
    { id: '10', name: 'Hamilton', group: 2 },
    { id: '11', name: 'London', group: 2 },
    { id: '12', name: 'Windsor', group: 2 },
    { id: '13', name: 'Sudbury', group: 2 },
    { id: '14', name: 'Thunder Bay', group: 2 },
    
    // Group 3 - Northern Territories (from screenshot)
    { id: '15', name: 'CCL Ville Lake', group: 3 },
    { id: '16', name: 'Cambridge Bay', group: 3 },
    { id: '17', name: 'Deline', group: 3 },
    { id: '18', name: 'Fort Good Hope', group: 3 },
    { id: '19', name: 'Fort Simpson', group: 3 },
    { id: '20', name: 'Gjoa Haven', group: 3 },
    { id: '21', name: 'Holmanulukhakt', group: 3 },
    { id: '22', name: 'Injvik', group: 3 },
    { id: '23', name: 'Kugaaruk', group: 3 },
    { id: '24', name: 'Kugluktuk', group: 3 },
    { id: '25', name: 'Lutselke', group: 3 },
    { id: '26', name: 'Norman Wells', group: 3 },
    { id: '27', name: 'Rae Lakes', group: 3 },
    { id: '28', name: 'Rankin Inlet', group: 3 },
    { id: '29', name: 'Taloyoak', group: 3 },
    { id: '30', name: 'Tuuta', group: 3 },
    { id: '31', name: 'Wekweti', group: 3 },
    { id: '32', name: 'What Ti', group: 3 },
    
    // Group 4 - Eastern Canada
    { id: '33', name: 'Montreal', group: 4 },
    { id: '34', name: 'Quebec City', group: 4 },
    { id: '35', name: 'Halifax', group: 4 },
    { id: '36', name: 'St. John\'s', group: 4 },
    { id: '37', name: 'Moncton', group: 4 },
    { id: '38', name: 'Fredericton', group: 4 },
    { id: '39', name: 'Charlottetown', group: 4 },
    
    // Group 5 - Additional Quebec destinations
    { id: '40', name: 'Sherbrooke', group: 5 },
    { id: '41', name: 'Trois-Rivières', group: 5 },
    { id: '42', name: 'Saguenay', group: 5 },
    { id: '43', name: 'Gatineau', group: 5 },
    { id: '44', name: 'Laval', group: 5 },
    
    // Group 6 - Additional Ontario destinations
    { id: '45', name: 'Mississauga', group: 6 },
    { id: '46', name: 'Brampton', group: 6 },
    { id: '47', name: 'Markham', group: 6 },
    { id: '48', name: 'Richmond Hill', group: 6 },
    { id: '49', name: 'Oakville', group: 6 },
    
    // Group 7 - Remote locations
    { id: '50', name: 'Iqaluit', group: 7 },
    { id: '51', name: 'Yellowknife', group: 7 },
    { id: '52', name: 'Whitehorse', group: 7 },
    { id: '53', name: 'Inuvik', group: 7 },
  ];

  private airTags: AirTag[] = [];
  private airTagsSubject = new BehaviorSubject<AirTag[]>(this.airTags);

  getFlights(): Flight[] {
    return this.flights;
  }

  getDestinationsByGroup(group: number): Destination[] {
    return this.destinations.filter(d => d.group === group);
  }

  getAllDestinations(): Destination[] {
    return this.destinations;
  }

  getAirTags(): Observable<AirTag[]> {
    return this.airTagsSubject.asObservable();
  }

  createAirTag(tag: Omit<AirTag, 'id' | 'createdAt'>): AirTag {
    const newTag: AirTag = {
      ...tag,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    this.airTags.push(newTag);
    this.airTagsSubject.next([...this.airTags]);
    return newTag;
  }

  deleteAirTag(id: string): void {
    this.airTags = this.airTags.filter(tag => tag.id !== id);
    this.airTagsSubject.next([...this.airTags]);
  }
}
