import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlightDataService, AirTag } from '../../services/flight-data';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-view-air-tags',
  imports: [CommonModule],
  templateUrl: './view-air-tags.html',
  styleUrl: './view-air-tags.css',
})
export class ViewAirTags implements OnInit {
  airTags$: Observable<AirTag[]>;
  airTags: AirTag[] = [];

  constructor(private flightDataService: FlightDataService) {
    this.airTags$ = this.flightDataService.getAirTags();
  }

  ngOnInit(): void {
    this.airTags$.subscribe(tags => {
      this.airTags = tags;
    });
  }

  deleteTag(id: string): void {
    if (confirm('Are you sure you want to delete this tag?')) {
      this.flightDataService.deleteAirTag(id);
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleString();
  }
}
