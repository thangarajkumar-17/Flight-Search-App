# Flight Search Application

## Overview

A simple flight search application developed using Angular 21 as part of an Angular REST API integration assessment.

The application allows users to search for flights, view available results, filter flights by price and number of stops, and view individual flight details.

## Technologies Used

- Angular 21
- TypeScript
- HTML5
- SCSS
- RxJS
- Angular Reactive Forms
- Angular Router
- Angular HttpClient
- JSON Server
- Git

## Features

- Flight search using source, destination and travel dates.
- Reactive form validation.
- Passenger selection.
- Flight results with airline, flight number, timings, duration, price and stops.
- Price and number-of-stops filters.
- Flight details page.
- REST API integration.
- Loading, error and empty-result handling.
- Responsive user interface.

## Project Setup

### Prerequisites

- Node.js (compatible with the installed Angular CLI)
- npm
- Angular CLI
- Visual Studio Code

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/flight-search-app.git
```

Navigate to the project directory:

```bash
cd flight-search-app
```

Install dependencies:

```bash
npm install
```

## Running the Application

The application uses JSON Server as a local mock REST API.

### Step 1: Start the mock API

Open a terminal and run:

```bash
npm run api
```

The mock API will run at:

`http://localhost:3000`

### Step 2: Start Angular

Open another terminal and run:

```bash
npm start
```

The Angular application will be available at:

`http://localhost:4200`

Keep both terminals running while testing the application.

## API Details

The application uses JSON Server with flight records stored in `db.json`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/flights` | Retrieve all flights |
| GET | `/flights?from=Chennai&to=Bangalore&departureDate=2026-12-10` | Search flights |
| GET | `/flights/1` | Retrieve flight details |

The API runs on port 3000.


## Key Implementation Decisions

- Used a feature-based folder structure to organize flight-related functionality.
- Used an NgModule-based architecture.
- Implemented Reactive Forms for search form validation.
- Separated API communication into FlightService.
- Used TypeScript interfaces for request and response models.
- Used RxJS switchMap for search requests.
- Used combineLatest and map for client-side filtering.
- Used Angular Router for flight details navigation.
- Implemented loading, error and empty-result states.
- Used reusable components for flight cards, filters and search forms.

## Assumptions

- JSON Server is used as a mock REST API because no external flight API was provided.
- The flight records are sample data and do not represent real-time flight availability or prices.
- Mock search filters by source, destination and departure date.
- Return date and passenger count are collected in the search form but are not used to filter the current mock dataset.
- Price and stops filtering are handled on the Angular frontend.

## Build

To generate a production build:

```bash
npm run build
```

