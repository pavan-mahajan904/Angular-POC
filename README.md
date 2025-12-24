# Flight Despatch Bill System

A modern Angular application for managing domestic air tags and flight despatch operations for Canada Post.

## Features

- **Create Air Tags**: Create and print domestic air tags with comprehensive form options
  - Despatch Type selection (Xpresspost, Type 2-5)
  - Destination selection with grouping (Group 1-7)
  - Flight selection with shuttle departure times
  - Weight input with scale reading simulation
  - SIS Day selection (Sun-Sat)
  - Routing options (Local, Forward, Flex)
  
- **View Air Tags**: View all created air tags in a table format with delete functionality

- **Despatch Summary**: Comprehensive summary dashboard showing:
  - Total tags and weight
  - Breakdown by despatch type
  - Breakdown by destination
  - Breakdown by flight
  - Detailed table of all tags

- **Dashboard**: Quick access to all main features

## Technology Stack

- **Angular 21**: Latest Angular framework with standalone components
- **Angular Material**: UI component library
- **TypeScript**: Type-safe development
- **RxJS**: Reactive programming for data management

## Project Structure

```
flight-despatch-system/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── layout/          # Main layout with header and sidebar
│   │   │   ├── dashboard/       # Dashboard component
│   │   │   ├── create-air-tags/ # Create Air Tags form
│   │   │   ├── view-air-tags/   # View Air Tags table
│   │   │   └── despatch-summary/# Despatch Summary dashboard
│   │   ├── services/
│   │   │   └── flight-data.ts   # Data service for flights, destinations, and tags
│   │   ├── app.routes.ts        # Application routing
│   │   └── app.ts              # Root component
│   └── styles.css              # Global styles
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Navigate to the project directory:
```bash
cd flight-despatch-system
```

2. Install dependencies (if not already installed):
```bash
npm install
```

### Development Server

Run the development server:

```bash
npm start
```

The application will be available at `http://localhost:4200/`

### Build for Production

Build the application for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Usage

### Creating an Air Tag

1. Navigate to "Create Air Tags" from the sidebar or dashboard
2. Select a Despatch Type (default: Xpresspost)
3. Choose a Destination Group (1-7)
4. Select a destination from the grid
5. Choose a flight from the flight table
6. Enter weight (or use "Read Scale" to simulate scale reading)
7. Select SIS Day
8. Choose Routing option
9. Click "Save and Print Tag"

### Viewing Air Tags

- Navigate to "View Air Tags" to see all created tags
- Use the "Delete" button to remove tags

### Despatch Summary

- Navigate to "Despatch Summary" to view:
  - Total tags and weight statistics
  - Breakdowns by type, destination, and flight
  - Complete list of all tags

## Key Features Implementation

### Data Management

The `FlightDataService` manages:
- Flight information with departure times
- Destination data organized by groups
- Air tag creation and storage
- Observable-based reactive data flow

### Responsive Design

- Clean, modern UI matching the original design
- Responsive layout for different screen sizes
- Intuitive navigation with collapsible menu sections

### Form Validation

- Required field validation for tag creation
- User-friendly error messages
- Form reset functionality

## Configuration

### Site-Specific Configuration

Based on the requirements, different sites may have:
- Different destination groups
- Different product types (Priority Courier, Premium products, etc.)
- Different flight offset times (e.g., 120 minutes)
- Different FSA (Forward Sortation Area) processing

These can be configured in the `FlightDataService` or through a configuration service.

## Future Enhancements

- Integration with actual scale hardware
- Printer integration for tag printing
- Database persistence
- User authentication and authorization
- Multi-site configuration management
- Flight Despatch Bill (FDB) functionality
- Administration panel
- Exception scenario handling (cancel FDB, ad hoc FDB, manual FDB)

## License

This project is created for Canada Post Flight Despatch Bill System.

## Support

For support and questions, refer to the User Guide in the application header.
