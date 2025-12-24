import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlightDataService, AirTag } from '../../services/flight-data';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-despatch-summary',
  imports: [CommonModule],
  templateUrl: './despatch-summary.html',
  styleUrl: './despatch-summary.css',
})
export class DespatchSummary implements OnInit {
  airTags$: Observable<AirTag[]>;
  airTags: AirTag[] = [];
  
  summary: {
    totalTags: number;
    totalWeight: number;
    byDespatchType: { [key: string]: number };
    byDestination: { [key: string]: number };
    byFlight: { [key: string]: number };
  } = {
    totalTags: 0,
    totalWeight: 0,
    byDespatchType: {},
    byDestination: {},
    byFlight: {}
  };

  constructor(private flightDataService: FlightDataService) {
    this.airTags$ = this.flightDataService.getAirTags();
  }

  ngOnInit(): void {
    this.airTags$.subscribe(tags => {
      this.airTags = tags;
      this.calculateSummary();
    });
  }

  calculateSummary(): void {
    this.summary = {
      totalTags: this.airTags.length,
      totalWeight: this.airTags.reduce((sum, tag) => sum + (tag.weight || 0), 0),
      byDespatchType: {},
      byDestination: {},
      byFlight: {}
    };

    this.airTags.forEach(tag => {
      this.summary.byDespatchType[tag.despatchType] = 
        (this.summary.byDespatchType[tag.despatchType] || 0) + 1;
      
      this.summary.byDestination[tag.destination] = 
        (this.summary.byDestination[tag.destination] || 0) + 1;
      
      const flightKey = `${tag.flight.flightNumber} - ${tag.flight.date}`;
      this.summary.byFlight[flightKey] = 
        (this.summary.byFlight[flightKey] || 0) + 1;
    });
  }

  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
}
