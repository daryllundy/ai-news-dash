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

### Recently Implemented Features

All features from SUGGESTIONS.md have been implemented:

1. **Multi-timeframe Analysis**: 1 week, 1 month, and custom date range selector for historical short interest trends
2. **Rich Visualizations**: Time series line charts, volatility heatmaps with color-coded intensity
3. **Company Drill-Downs**: Click any ticker or table row to open detailed modal with history, news, and institutional data
4. **Volatile Ticker Highlighting**: AI Bubble Watchlist with top 3 most volatile stocks, special badges for high-risk stocks
5. **Watchlist & Alerts**: Browser notifications for short interest spikes, price changes, and news mentions (localStorage persistence)
6. **Enhanced Institutional Activity**: SEC EDGAR filing links for verification
7. **News Sentiment Indicators**: Positive/negative/neutral badges with emoji indicators
8. **Export Functionality**: CSV and JSON export for all dashboard data
9. **Context Tooltips**: Informative hover tooltips explaining metrics (Short Interest, % of Float, Days to Cover)
10. **Accessibility Features**: ARIA labels, keyboard navigation, reduced motion support, high contrast mode, mobile optimizations
11. **Data Attribution**: Footer showing data sources (FINRA, SEC EDGAR, exchanges) with last update time

### Current Limitations

1. **Static Data**: All stock, institutional, and news data is hardcoded
2. **Simulated Updates**: Price and volatility updates simulated via Math.random()
3. **Alert System**: Relies on browser Notification API (requires user permission)
