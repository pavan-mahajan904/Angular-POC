import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FlightDataService, Flight, Destination } from '../../services/flight-data';

@Component({
  selector: 'app-create-air-tags',
  imports: [CommonModule, FormsModule],
  templateUrl: './create-air-tags.html',
  styleUrl: './create-air-tags.css',
})
export class CreateAirTags implements OnInit {
  despatchTypes = ['Xpresspost', 'Type 2', 'Type 3', 'Type 4', 'Type 5'];
  selectedDespatchType = 'Xpresspost';
  
  destinationGroups = [1, 2, 3, 4, 5, 6, 7];
  selectedGroup = 3;
  destinations: Destination[] = [];
  
  flights: Flight[] = [];
  selectedFlight: Flight | null = null;
  
  weight: number | null = null;
  blankTagCount = 1;
  
  sisDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  selectedSisDay = 'Sun';
  
  routingOptions = ['Local', 'Forward', 'Flex'];
  selectedRouting = 'Local';
  
  selectedDestination: Destination | null = null;

  constructor(
    private flightDataService: FlightDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.flights = this.flightDataService.getFlights();
    this.loadDestinations();
  }

  loadDestinations(): void {
    this.destinations = this.flightDataService.getDestinationsByGroup(this.selectedGroup);
  }

  onGroupChange(group: number): void {
    this.selectedGroup = group;
    this.loadDestinations();
    this.selectedDestination = null;
  }

  selectDestination(destination: Destination): void {
    this.selectedDestination = destination;
  }

  selectFlight(flight: Flight): void {
    this.selectedFlight = flight;
  }

  saveAndPrintTag(): void {
    if (!this.selectedDestination || !this.selectedFlight || !this.weight) {
      alert('Please select destination, flight, and enter weight');
      return;
    }

    const newTag = this.flightDataService.createAirTag({
      despatchType: this.selectedDespatchType,
      destination: this.selectedDestination.name,
      flight: this.selectedFlight,
      weight: this.weight,
      sisDay: this.selectedSisDay,
      routing: this.selectedRouting,
    });

    console.log('Tag created:', newTag);
    alert('Tag saved and printed successfully!');
    
    // Reset form
    this.resetForm();
  }

  printBlankTag(): void {
    console.log(`Printing ${this.blankTagCount} blank tag(s)`);
    alert(`Printing ${this.blankTagCount} blank tag(s)`);
  }

  readScale(): void {
    // Simulate reading from scale
    this.weight = Math.round((Math.random() * 50 + 1) * 100) / 100;
  }

  cancelTag(): void {
    if (confirm('Are you sure you want to cancel this tag?')) {
      this.resetForm();
    }
  }

  reprintTag(): void {
    alert('Reprint tag functionality - would open reprint dialog');
  }

  cancelFlight(): void {
    if (confirm('Are you sure you want to cancel this flight?')) {
      this.selectedFlight = null;
    }
  }

  resetForm(): void {
    this.selectedDespatchType = 'Xpresspost';
    this.selectedGroup = 3;
    this.loadDestinations();
    this.selectedDestination = null;
    this.selectedFlight = null;
    this.weight = null;
    this.selectedSisDay = 'Sun';
    this.selectedRouting = 'Local';
    this.blankTagCount = 1;
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  goToDespatchSummary(): void {
    this.router.navigate(['/domestic-air-tags/summary']);
  }
}
