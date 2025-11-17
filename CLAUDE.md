# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AI Sector Short Interest Dashboard - A static web application for tracking institutional shorting activity, stock prices, and AI market news for major AI companies (NVDA, MSFT, GOOGL, META, AMD, PLTR).

## Architecture

### Static Web Application
This is a pure client-side application with no build system or backend:
- **index.html** - Single-page application structure with three main panels
- **app.js** - All application logic, data management, and rendering
- **style.css** - Custom design system + dashboard-specific styles

### Data Flow
- All data is currently hardcoded in `app.js` (stockData, institutionalActivity, newsItems arrays at lines 2-153)
- State management via global variables (currentSort, tickerUpdateInterval, lastUpdateTime)
- Real-time updates simulated via intervals (price changes, ticker updates)

### Three-Column Layout
The dashboard uses a CSS Grid layout (app.js:161-169):
1. **Left Panel (40%)**: Short Interest Tracker with sortable table, bar chart, and institutional activity cards
2. **Middle Panel (35%)**: Stock ticker cards with sparklines
3. **Right Panel (25%)**: News feed and embedded Bloomberg video

## Development

### Running the Application
Open `index.html` directly in a browser - no build process required:
```bash
open index.html
```

Or use a simple HTTP server:
```bash
python3 -m http.server 8000
# Then visit http://localhost:8000
```

### Key Components

**Data Rendering** (app.js:161-377):
- `renderShortInterestTable()` - Populates stock data table
- `renderActivityCards()` - Institutional activity notifications
- `renderBarChart()` - Short interest comparison visualization
- `renderTickerGrid()` - Stock price cards with sparklines
- `renderNewsFeed()` - Filterable news items
- `drawSparkline()` - Canvas-based price trend visualization

**Auto-Update System** (app.js:464-498):
- Ticker prices update every 3 seconds when auto-refresh is enabled
- Simulated price movements via randomization
- Manual refresh via header refresh button

**Interactivity** (app.js:379-442):
- Sortable table headers (visual only, not yet functional)
- Filter buttons for short interest and news categories
- Collapsible panels
- Alert banner dismissal
- Auto-refresh toggle

### Design System

The CSS uses a comprehensive design token system (style.css:1-740):
- Automatic dark/light mode via `prefers-color-scheme`
- Manual theme switching via `data-color-scheme` attribute
- Custom CSS properties for colors, typography, spacing, shadows
- Responsive breakpoints: 480px, 768px, 1200px

Dashboard-specific styles start at style.css:741.

### Current Limitations

1. **Static Data**: All stock, institutional, and news data is hardcoded
2. **Sort Functionality**: Table sorting only provides visual feedback (app.js:444-461)
3. **Filter Logic**: Short interest filters have placeholder logic (app.js:408-414)
4. **Price Updates**: Simulated via Math.random(), not real market data

## Future Enhancements

See SUGGESTIONS.md for comprehensive feature roadmap including:
- Multi-timeframe analysis
- Real data integration
- Historical charts and drill-downs
- Watchlist/alerts system
- API/export capabilities
