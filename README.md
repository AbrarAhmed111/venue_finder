# Venue Finder

A modern, interactive web application for discovering and exploring venues. Built with React and integrated with Google Maps API, this application allows users to search for venues, filter by location, state, region, and capacity, and visualize them on an interactive map.

## Features

- 🔍 **Venue Search**: Search for venues by name
- 📍 **Location-Based Search**: Use your current location to find nearby venues
- 🗺️ **Interactive Map**: View venues on Google Maps with custom markers
- 🎯 **Advanced Filtering**: Filter venues by:
  - State
  - Region
  - Minimum capacity
- 📱 **Responsive Design**: Optimized for both desktop and mobile devices
- 🎨 **Modern UI**: Built with Tailwind CSS for a clean, modern interface
- ⚡ **Fast Performance**: Powered by Vite for lightning-fast development and builds

## Tech Stack

- **React** 17.0.2 - UI library
- **Vite** 5.0.12 - Build tool and dev server
- **React Router DOM** 5.2.0 - Client-side routing
- **Google Maps API** (@react-google-maps/api) - Map integration
- **Tailwind CSS** 3.4.8 - Utility-first CSS framework
- **Axios** 1.7.3 - HTTP client
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications

## Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn package manager
- Google Maps API key

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd venue_finder
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

4. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

## Environment Variables

Create a `.env` file in the root directory with the following variable:

- `VITE_GOOGLE_MAPS_API_KEY` - Your Google Maps JavaScript API key

To get a Google Maps API key:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Maps JavaScript API
4. Create credentials (API key)
5. Add the API key to your `.env` file

## Available Scripts

- `npm start` - Start the development server
- `npm run build` - Build the application for production
- `npm run serve` - Preview the production build locally
- `npm test` - Run tests

## Project Structure

```
venue_finder/
├── public/              # Static assets
│   ├── favicon.ico
│   ├── favicon.png
│   ├── logo.webp
│   └── manifest.json
├── src/
│   ├── assets/         # Images and CSS
│   │   ├── css/
│   │   └── img/
│   ├── components/     # React components
│   │   ├── SearchPanel.jsx
│   │   ├── VenueHero.jsx
│   │   ├── VenueList.jsx
│   │   ├── VenueMapDesktop.jsx
│   │   ├── VenueMapMobile.jsx
│   │   └── SiteFooter.jsx
│   ├── views/          # Page components
│   │   └── VenueFinder.jsx
│   ├── App.jsx         # Main app component
│   └── index.jsx       # Entry point
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── postcss.config.js   # PostCSS configuration
```

## Usage

1. **Search by Name**: Enter a venue name in the search bar and click "Find venues"
2. **Use Current Location**: Click "Use my current location" to find venues near you
3. **Filter Results**: Use the dropdown filters to narrow down results by state, region, or minimum capacity
4. **View on Map**: Click on any venue card to focus on it on the map
5. **Hover Interaction**: Hover over venue cards to highlight the corresponding marker on the map

## Build for Production

To create a production build:

```bash
npm run build
```

The build output will be in the `dist` directory, ready to be deployed to any static hosting service.

## Deployment

The application can be deployed to various platforms:

- **Vercel**: Connect your repository and deploy automatically
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions to build and deploy
- **Any static hosting service**: Upload the contents of the `dist` folder

## Notes

- The application is designed to be embedded in a WordPress site (deluxecatering.com)
- It communicates with the parent window to adjust iframe height dynamically
- Venue data is fetched from a WordPress REST API endpoint

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.
