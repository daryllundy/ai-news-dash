// Data with historical tracking
const stockData = [
  {
    symbol: 'NVDA',
    name: 'Nvidia Corporation',
    shortInterestShares: 238600000,
    shortInterestPercent: 1.02,
    daysToCover: 1.35,
    price: 186.44,
    changePercent: -2.3,
    volume: 167970000,
    color: '#76b900',
    history: [
      { date: '2025-11-10', shortInterestPercent: 0.98, shortInterestShares: 230000000 },
      { date: '2025-11-11', shortInterestPercent: 0.99, shortInterestShares: 232500000 },
      { date: '2025-11-12', shortInterestPercent: 1.00, shortInterestShares: 234000000 },
      { date: '2025-11-13', shortInterestPercent: 1.01, shortInterestShares: 236000000 },
      { date: '2025-11-14', shortInterestPercent: 1.01, shortInterestShares: 237000000 },
      { date: '2025-11-15', shortInterestPercent: 1.02, shortInterestShares: 238000000 },
      { date: '2025-11-16', shortInterestPercent: 1.02, shortInterestShares: 238300000 },
      { date: '2025-11-17', shortInterestPercent: 1.02, shortInterestShares: 238600000 },
      { date: '2025-10-20', shortInterestPercent: 0.85, shortInterestShares: 200000000 },
      { date: '2025-10-27', shortInterestPercent: 0.92, shortInterestShares: 215000000 },
      { date: '2025-11-03', shortInterestPercent: 0.96, shortInterestShares: 225000000 }
    ]
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    shortInterestShares: 45000000,
    shortInterestPercent: 0.58,
    daysToCover: 0.9,
    price: 425.67,
    changePercent: 0.8,
    volume: 28500000,
    color: '#00a4ef',
    history: [
      { date: '2025-11-10', shortInterestPercent: 0.54, shortInterestShares: 42000000 },
      { date: '2025-11-11', shortInterestPercent: 0.55, shortInterestShares: 42500000 },
      { date: '2025-11-12', shortInterestPercent: 0.56, shortInterestShares: 43200000 },
      { date: '2025-11-13', shortInterestPercent: 0.57, shortInterestShares: 44000000 },
      { date: '2025-11-14', shortInterestPercent: 0.57, shortInterestShares: 44200000 },
      { date: '2025-11-15', shortInterestPercent: 0.58, shortInterestShares: 44500000 },
      { date: '2025-11-16', shortInterestPercent: 0.58, shortInterestShares: 44800000 },
      { date: '2025-11-17', shortInterestPercent: 0.58, shortInterestShares: 45000000 },
      { date: '2025-10-20', shortInterestPercent: 0.48, shortInterestShares: 37000000 },
      { date: '2025-10-27', shortInterestPercent: 0.51, shortInterestShares: 39500000 },
      { date: '2025-11-03', shortInterestPercent: 0.53, shortInterestShares: 41000000 }
    ]
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    shortInterestShares: 32000000,
    shortInterestPercent: 0.44,
    daysToCover: 1.1,
    price: 178.32,
    changePercent: 1.2,
    volume: 19200000,
    color: '#4285f4',
    history: [
      { date: '2025-11-10', shortInterestPercent: 0.41, shortInterestShares: 29800000 },
      { date: '2025-11-11', shortInterestPercent: 0.42, shortInterestShares: 30500000 },
      { date: '2025-11-12', shortInterestPercent: 0.42, shortInterestShares: 30800000 },
      { date: '2025-11-13', shortInterestPercent: 0.43, shortInterestShares: 31200000 },
      { date: '2025-11-14', shortInterestPercent: 0.43, shortInterestShares: 31400000 },
      { date: '2025-11-15', shortInterestPercent: 0.44, shortInterestShares: 31700000 },
      { date: '2025-11-16', shortInterestPercent: 0.44, shortInterestShares: 31850000 },
      { date: '2025-11-17', shortInterestPercent: 0.44, shortInterestShares: 32000000 },
      { date: '2025-10-20', shortInterestPercent: 0.38, shortInterestShares: 27500000 },
      { date: '2025-10-27', shortInterestPercent: 0.39, shortInterestShares: 28500000 },
      { date: '2025-11-03', shortInterestPercent: 0.40, shortInterestShares: 29000000 }
    ]
  },
  {
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    shortInterestShares: 28000000,
    shortInterestPercent: 0.52,
    daysToCover: 0.8,
    price: 612.45,
    changePercent: -0.5,
    volume: 14800000,
    color: '#0668e1',
    history: [
      { date: '2025-11-10', shortInterestPercent: 0.49, shortInterestShares: 26200000 },
      { date: '2025-11-11', shortInterestPercent: 0.50, shortInterestShares: 26700000 },
      { date: '2025-11-12', shortInterestPercent: 0.50, shortInterestShares: 27000000 },
      { date: '2025-11-13', shortInterestPercent: 0.51, shortInterestShares: 27300000 },
      { date: '2025-11-14', shortInterestPercent: 0.51, shortInterestShares: 27500000 },
      { date: '2025-11-15', shortInterestPercent: 0.52, shortInterestShares: 27700000 },
      { date: '2025-11-16', shortInterestPercent: 0.52, shortInterestShares: 27900000 },
      { date: '2025-11-17', shortInterestPercent: 0.52, shortInterestShares: 28000000 },
      { date: '2025-10-20', shortInterestPercent: 0.45, shortInterestShares: 24000000 },
      { date: '2025-10-27', shortInterestPercent: 0.47, shortInterestShares: 25200000 },
      { date: '2025-11-03', shortInterestPercent: 0.48, shortInterestShares: 25800000 }
    ]
  },
  {
    symbol: 'AMD',
    name: 'Advanced Micro Devices',
    shortInterestShares: 89000000,
    shortInterestPercent: 5.8,
    daysToCover: 2.3,
    price: 143.78,
    changePercent: -1.8,
    volume: 52300000,
    color: '#ed1c24',
    history: [
      { date: '2025-11-10', shortInterestPercent: 5.5, shortInterestShares: 84500000 },
      { date: '2025-11-11', shortInterestPercent: 5.6, shortInterestShares: 86000000 },
      { date: '2025-11-12', shortInterestPercent: 5.6, shortInterestShares: 86500000 },
      { date: '2025-11-13', shortInterestPercent: 5.7, shortInterestShares: 87500000 },
      { date: '2025-11-14', shortInterestPercent: 5.7, shortInterestShares: 88000000 },
      { date: '2025-11-15', shortInterestPercent: 5.8, shortInterestShares: 88400000 },
      { date: '2025-11-16', shortInterestPercent: 5.8, shortInterestShares: 88700000 },
      { date: '2025-11-17', shortInterestPercent: 5.8, shortInterestShares: 89000000 },
      { date: '2025-10-20', shortInterestPercent: 4.8, shortInterestShares: 73500000 },
      { date: '2025-10-27', shortInterestPercent: 5.2, shortInterestShares: 79800000 },
      { date: '2025-11-03', shortInterestPercent: 5.4, shortInterestShares: 82900000 }
    ]
  },
  {
    symbol: 'PLTR',
    name: 'Palantir Technologies',
    shortInterestShares: 125000000,
    shortInterestPercent: 8.2,
    daysToCover: 3.1,
    price: 68.92,
    changePercent: -4.2,
    volume: 78900000,
    color: '#101820',
    history: [
      { date: '2025-11-10', shortInterestPercent: 7.8, shortInterestShares: 119000000 },
      { date: '2025-11-11', shortInterestPercent: 7.9, shortInterestShares: 120500000 },
      { date: '2025-11-12', shortInterestPercent: 8.0, shortInterestShares: 122000000 },
      { date: '2025-11-13', shortInterestPercent: 8.0, shortInterestShares: 122500000 },
      { date: '2025-11-14', shortInterestPercent: 8.1, shortInterestShares: 123500000 },
      { date: '2025-11-15', shortInterestPercent: 8.1, shortInterestShares: 124000000 },
      { date: '2025-11-16', shortInterestPercent: 8.2, shortInterestShares: 124500000 },
      { date: '2025-11-17', shortInterestPercent: 8.2, shortInterestShares: 125000000 },
      { date: '2025-10-20', shortInterestPercent: 6.5, shortInterestShares: 99000000 },
      { date: '2025-10-27', shortInterestPercent: 7.1, shortInterestShares: 108000000 },
      { date: '2025-11-03', shortInterestPercent: 7.6, shortInterestShares: 115800000 }
    ]
  }
];

const institutionalActivity = [
  {
    institution: 'Deutsche Bank',
    action: 'Considering AI Stock Basket Short',
    target: 'AI Sector (NVDA, PLTR, others)',
    reason: 'Hedging multi-billion data center exposure',
    date: 'November 2025',
    method: 'Synthetic Risk Transfer (SRT) / Direct Shorting',
    status: 'Active Consideration',
    highlight: 'danger',
    filingUrl: 'https://www.sec.gov/cgi-bin/browse-edgar?company=deutsche+bank&action=getcompany'
  },
  {
    institution: 'Scion Asset Management (Michael Burry)',
    action: 'Large Short Positions',
    target: 'NVDA and PLTR',
    details: '~80% of portfolio, $1B+ notional',
    date: '2025',
    method: 'Direct Short via Put Options',
    status: 'Active Position',
    highlight: 'purple',
    filingUrl: 'https://www.sec.gov/cgi-bin/browse-edgar?CIK=0001649339&action=getcompany'
  },
  {
    institution: 'Various Hedge Funds',
    action: 'Increased AI Shorts',
    target: 'AI Sector',
    reason: 'AI bubble concerns',
    date: '2025',
    method: 'Various derivatives and direct shorts',
    status: 'Increasing Positions',
    highlight: 'blue',
    filingUrl: 'https://www.sec.gov/edgar/searchedgar/companysearch.html'
  }
];

const newsItems = [
  {
    headline: 'Deutsche Bank Explores Hedging Strategies as AI Data Center Investments Surge',
    source: 'Financial Times',
    time: '2 hours ago',
    tags: ['Short Selling', 'Hedge Funds', 'AI'],
    sentiment: 'neutral'
  },
  {
    headline: "Michael Burry's Scion Fund Takes Massive Short Position Against Nvidia",
    source: 'Bloomberg',
    time: '5 hours ago',
    tags: ['Short Selling', 'AI Companies', 'NVDA'],
    sentiment: 'negative'
  },
  {
    headline: 'Short Interest in Palantir Reaches Multi-Year High Amid Valuation Concerns',
    source: 'MarketWatch',
    time: '8 hours ago',
    tags: ['Short Selling', 'AI Companies', 'PLTR'],
    sentiment: 'negative'
  },
  {
    headline: 'AI Bubble Warnings Intensify as Tech Sector Concentration Hits Record Levels',
    source: 'CNBC',
    time: '1 day ago',
    tags: ['Markets', 'AI', 'Regulatory'],
    sentiment: 'negative'
  },
  {
    headline: 'Institutional Investors Split on AI Sector Outlook for 2025',
    source: 'Wall Street Journal',
    time: '1 day ago',
    tags: ['Hedge Funds', 'AI Companies'],
    sentiment: 'neutral'
  },
  {
    headline: 'Short Sellers Target AI Infrastructure Plays Amid Pricing Pressure',
    source: 'Reuters',
    time: '2 days ago',
    tags: ['Short Selling', 'Markets'],
    sentiment: 'negative'
  },
  {
    headline: 'Nvidia Reports Strong Quarter But Short Interest Climbs to 238M Shares',
    source: 'Seeking Alpha',
    time: '2 days ago',
    tags: ['NVDA', 'AI Companies'],
    sentiment: 'positive'
  },
  {
    headline: 'SEC Increases Scrutiny of Synthetic Risk Transfer Products in Banking Sector',
    source: 'Financial Times',
    time: '3 days ago',
    tags: ['Regulatory', 'Hedge Funds'],
    sentiment: 'neutral'
  }
];

// State
let currentSort = { column: null, ascending: true };
let tickerUpdateInterval;
let lastUpdateTime = Date.now();
let selectedTimeframe = '1week'; // '1week', '1month', 'custom'
let customStartDate = null;
let customEndDate = null;
let alertRules = JSON.parse(localStorage.getItem('alertRules') || '[]');
let previousStockData = {};

// Initialize
function init() {
  updateDateTime();
  setInterval(updateDateTime, 1000);

  renderShortInterestTable();
  renderActivityCards();
  renderBarChart();
  renderTimeSeriesChart();
  renderVolatilityHeatmap();
  renderVolatileStocksList();
  renderTickerGrid();
  renderNewsFeed();

  setupEventListeners();
  initYouTubeChannelSelector();
  startTickerUpdates();

  // Initialize previous stock data
  stockData.forEach(stock => {
    previousStockData[stock.symbol] = {
      price: stock.price,
      shortInterestPercent: stock.shortInterestPercent
    };
  });

  // Check alerts periodically
  setInterval(checkAlerts, 30000); // Check every 30 seconds
  
  // Show alert banner initially
  setTimeout(() => {
    document.getElementById('alertBanner').style.display = 'flex';
  }, 1000);
}

// Update Date/Time
function updateDateTime() {
  const now = new Date();
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  };
  document.getElementById('currentTime').textContent = now.toLocaleDateString('en-US', options);
}

// Get filtered history based on timeframe
function getFilteredHistory(stock) {
  if (!stock.history || stock.history.length === 0) return [];

  const sortedHistory = [...stock.history].sort((a, b) => new Date(a.date) - new Date(b.date));
  const now = new Date('2025-11-17');

  if (selectedTimeframe === '1week') {
    const oneWeekAgo = new Date(now);
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return sortedHistory.filter(h => new Date(h.date) >= oneWeekAgo);
  } else if (selectedTimeframe === '1month') {
    const oneMonthAgo = new Date(now);
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    return sortedHistory.filter(h => new Date(h.date) >= oneMonthAgo);
  } else if (selectedTimeframe === 'custom' && customStartDate && customEndDate) {
    return sortedHistory.filter(h => {
      const date = new Date(h.date);
      return date >= customStartDate && date <= customEndDate;
    });
  }

  return sortedHistory;
}

// Calculate change over timeframe
function calculateChange(stock) {
  const history = getFilteredHistory(stock);
  if (history.length < 2) return 0;

  const oldest = history[0];
  const newest = history[history.length - 1];

  return ((newest.shortInterestPercent - oldest.shortInterestPercent) / oldest.shortInterestPercent * 100).toFixed(1);
}

// Render Short Interest Table
function renderShortInterestTable() {
  const tbody = document.getElementById('shortInterestTableBody');
  tbody.innerHTML = '';

  stockData.forEach(stock => {
    const row = document.createElement('tr');
    const changePercent = calculateChange(stock);
    const isPositive = parseFloat(changePercent) > 0;

    row.innerHTML = `
      <td class="company-cell">${stock.name}</td>
      <td><span class="ticker-badge">${stock.symbol}</span></td>
      <td>${formatNumber(stock.shortInterestShares)}</td>
      <td>${stock.shortInterestPercent}%</td>
      <td>${stock.daysToCover}</td>
      <td>
        <span class="trend-indicator ${isPositive ? 'positive' : 'negative'}">
          ${isPositive ? '▲' : '▼'} ${Math.abs(changePercent)}%
        </span>
      </td>
    `;

    // Add click handler for drill-down
    row.style.cursor = 'pointer';
    row.addEventListener('click', () => openCompanyModal(stock.symbol));

    tbody.appendChild(row);
  });
}

// Render Activity Cards
function renderActivityCards() {
  const container = document.getElementById('activityCards');
  container.innerHTML = '';

  institutionalActivity.forEach(activity => {
    const card = document.createElement('div');
    card.className = `activity-card ${activity.highlight === 'danger' ? 'highlight' : activity.highlight === 'purple' ? 'highlight-purple' : ''}`;

    card.innerHTML = `
      <div class="activity-card-header">
        <div class="institution-name">${activity.institution}</div>
        <div class="activity-date">${activity.date}</div>
      </div>
      <div class="activity-action">${activity.action}</div>
      <div class="activity-details">
        <strong>Target:</strong> ${activity.target}<br>
        ${activity.reason ? `<strong>Reason:</strong> ${activity.reason}<br>` : ''}
        ${activity.details ? `<strong>Size:</strong> ${activity.details}<br>` : ''}
        <strong>Status:</strong> ${activity.status}
      </div>
      <div class="activity-method">${activity.method}</div>
      ${activity.filingUrl ? `<a href="${activity.filingUrl}" target="_blank" class="filing-link">View SEC Filings →</a>` : ''}
    `;

    container.appendChild(card);
  });
}

// Render Bar Chart
function renderBarChart() {
  const container = document.getElementById('shortInterestChart');
  container.innerHTML = '';
  
  const maxPercent = Math.max(...stockData.map(s => s.shortInterestPercent));
  
  stockData.forEach(stock => {
    const item = document.createElement('div');
    item.className = 'bar-chart-item';
    
    const width = (stock.shortInterestPercent / maxPercent) * 100;
    
    item.innerHTML = `
      <div class="bar-label">${stock.symbol}</div>
      <div class="bar-container">
        <div class="bar-fill" style="width: ${width}%">
          <span class="bar-value">${stock.shortInterestPercent}%</span>
        </div>
      </div>
    `;
    
    container.appendChild(item);
  });
}

// Render Time Series Chart
function renderTimeSeriesChart() {
  const canvas = document.getElementById('timeSeriesChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const width = canvas.offsetWidth;
  const height = 300;
  canvas.width = width;
  canvas.height = height;

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Get all unique dates from all stocks
  const allDates = new Set();
  stockData.forEach(stock => {
    const history = getFilteredHistory(stock);
    history.forEach(h => allDates.add(h.date));
  });

  const sortedDates = Array.from(allDates).sort();
  if (sortedDates.length === 0) return;

  // Chart dimensions
  const padding = 40;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  // Find max value for scaling
  let maxValue = 0;
  stockData.forEach(stock => {
    const history = getFilteredHistory(stock);
    history.forEach(h => {
      if (h.shortInterestPercent > maxValue) maxValue = h.shortInterestPercent;
    });
  });

  // Draw grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = padding + (chartHeight * i) / 5;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Draw axes labels
  ctx.fillStyle = '#9ca3af';
  ctx.font = '11px sans-serif';
  for (let i = 0; i <= 5; i++) {
    const value = (maxValue * (5 - i)) / 5;
    const y = padding + (chartHeight * i) / 5;
    ctx.fillText(value.toFixed(1) + '%', 5, y + 4);
  }

  // Draw lines for each stock
  stockData.forEach((stock, index) => {
    const history = getFilteredHistory(stock);
    if (history.length === 0) return;

    ctx.strokeStyle = stock.color;
    ctx.lineWidth = 2;
    ctx.beginPath();

    history.forEach((point, i) => {
      const x = padding + (chartWidth * i) / (sortedDates.length - 1 || 1);
      const y = height - padding - (chartHeight * point.shortInterestPercent) / maxValue;

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw legend
    const legendY = height - padding + 20 + (index * 15);
    ctx.fillStyle = stock.color;
    ctx.fillRect(padding, legendY, 10, 10);
    ctx.fillStyle = '#e4e6eb';
    ctx.font = '11px sans-serif';
    ctx.fillText(stock.symbol, padding + 15, legendY + 9);
  });
}

// Render Volatility Heatmap
function renderVolatilityHeatmap() {
  const container = document.getElementById('volatilityHeatmap');
  if (!container) return;

  container.innerHTML = '';

  // Calculate volatility for each stock
  const volatilityData = stockData.map(stock => {
    const history = getFilteredHistory(stock);
    if (history.length < 2) return { ...stock, volatility: 0 };

    // Calculate standard deviation of changes
    const changes = [];
    for (let i = 1; i < history.length; i++) {
      const change = ((history[i].shortInterestPercent - history[i - 1].shortInterestPercent) /
                     history[i - 1].shortInterestPercent) * 100;
      changes.push(change);
    }

    const mean = changes.reduce((a, b) => a + b, 0) / changes.length;
    const variance = changes.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / changes.length;
    const volatility = Math.sqrt(variance);

    return { ...stock, volatility };
  });

  const maxVolatility = Math.max(...volatilityData.map(d => d.volatility));

  // Create heatmap cells
  volatilityData.forEach(stock => {
    const cell = document.createElement('div');
    cell.className = 'heatmap-cell';

    const intensity = stock.volatility / maxVolatility;
    const red = Math.floor(239 * intensity + 59 * (1 - intensity));
    const green = Math.floor(68 * intensity + 130 * (1 - intensity));
    const blue = Math.floor(68 * intensity + 246 * (1 - intensity));

    cell.style.background = `rgb(${red}, ${green}, ${blue})`;
    cell.innerHTML = `
      <div class="heatmap-symbol">${stock.symbol}</div>
      <div class="heatmap-value">${stock.volatility.toFixed(2)}%</div>
      <div class="heatmap-label">volatility</div>
    `;

    container.appendChild(cell);
  });
}

// Calculate stock volatility
function getStockVolatility(stock) {
  const history = getFilteredHistory(stock);
  if (history.length < 2) return 0;

  const changes = [];
  for (let i = 1; i < history.length; i++) {
    const change = ((history[i].shortInterestPercent - history[i - 1].shortInterestPercent) /
                   history[i - 1].shortInterestPercent) * 100;
    changes.push(change);
  }

  const mean = changes.reduce((a, b) => a + b, 0) / changes.length;
  const variance = changes.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / changes.length;
  return Math.sqrt(variance);
}

// Check if stock is on bubble watchlist
function isBubbleWatch(stock) {
  const volatility = getStockVolatility(stock);
  return volatility > 2 || stock.shortInterestPercent > 5; // High volatility or high short interest
}

// Render Volatile Stocks List
function renderVolatileStocksList() {
  const container = document.getElementById('volatileStocksList');
  if (!container) return;

  // Calculate volatility for all stocks and sort
  const stocksWithVolatility = stockData.map(stock => ({
    ...stock,
    volatility: getStockVolatility(stock)
  })).sort((a, b) => b.volatility - a.volatility);

  // Show top 3 most volatile
  const topVolatile = stocksWithVolatility.slice(0, 3);

  container.innerHTML = topVolatile.map(stock => `
    <div class="volatile-item">
      <div class="volatile-item-left">
        <span class="volatile-symbol" style="color: ${stock.color}">${stock.symbol}</span>
        <span class="volatile-name">${stock.name.split(' ')[0]}</span>
      </div>
      <div class="volatile-item-right">
        <span class="volatile-badge">⚡ ${stock.volatility.toFixed(2)}%</span>
        <span class="volatile-short">${stock.shortInterestPercent}% SI</span>
      </div>
    </div>
  `).join('');
}

// Render Ticker Grid
function renderTickerGrid() {
  const grid = document.getElementById('tickerGrid');
  grid.innerHTML = '';

  stockData.forEach(stock => {
    const card = document.createElement('div');
    const isBubble = isBubbleWatch(stock);
    card.className = `ticker-card ${isBubble ? 'bubble-watch' : ''}`;

    const isPositive = stock.changePercent > 0;
    const volatility = getStockVolatility(stock);

    card.innerHTML = `
      ${isBubble ? '<div class="bubble-badge">🔥 WATCHLIST</div>' : ''}
      <div class="ticker-icon" style="background: ${stock.color}">
        ${stock.symbol.substring(0, 2)}
      </div>
      <div class="ticker-symbol">${stock.symbol}</div>
      <div class="ticker-name">${stock.name.split(' ')[0]}</div>
      <div class="ticker-price">$${stock.price.toFixed(2)}</div>
      <div class="ticker-change ${isPositive ? 'positive' : 'negative'}">
        ${isPositive ? '▲' : '▼'} ${Math.abs(stock.changePercent).toFixed(2)}%
      </div>
      <div class="ticker-volatility">Volatility: ${volatility.toFixed(2)}%</div>
      <div class="ticker-volume">Vol: ${formatVolume(stock.volume)}</div>
      <canvas class="ticker-sparkline" data-symbol="${stock.symbol}"></canvas>
    `;

    // Add click handler for drill-down
    card.addEventListener('click', () => openCompanyModal(stock.symbol));

    grid.appendChild(card);
  });
  
  // Draw sparklines
  stockData.forEach(stock => {
    drawSparkline(stock.symbol);
  });
}

// Draw Sparkline
function drawSparkline(symbol) {
  const canvas = document.querySelector(`canvas[data-symbol="${symbol}"]`);
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;
  canvas.width = width;
  canvas.height = height;
  
  // Generate random data points
  const points = 20;
  const data = [];
  let value = 100;
  for (let i = 0; i < points; i++) {
    value += (Math.random() - 0.5) * 10;
    data.push(Math.max(80, Math.min(120, value)));
  }
  
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  
  // Draw line
  ctx.beginPath();
  ctx.strokeStyle = data[data.length - 1] > data[0] ? '#10b981' : '#ef4444';
  ctx.lineWidth = 2;
  
  data.forEach((value, i) => {
    const x = (i / (points - 1)) * width;
    const y = height - ((value - min) / range) * height;
    
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  
  ctx.stroke();
}

// Render News Feed
function renderNewsFeed(filter = 'all') {
  const feed = document.getElementById('newsFeed');
  feed.innerHTML = '';

  const filteredNews = filter === 'all'
    ? newsItems
    : newsItems.filter(item => item.tags.includes(filter));

  filteredNews.forEach(item => {
    const newsItem = document.createElement('div');
    newsItem.className = 'news-item';

    const sentimentEmoji = {
      'positive': '📈',
      'negative': '📉',
      'neutral': '➖'
    }[item.sentiment || 'neutral'];

    newsItem.innerHTML = `
      <a href="#" class="news-headline">${item.headline}</a>
      <div class="news-meta">
        <span class="news-source">${item.source}</span>
        <span class="news-time">${item.time}</span>
        <span class="news-sentiment sentiment-${item.sentiment || 'neutral'}">${sentimentEmoji} ${item.sentiment || 'neutral'}</span>
      </div>
      <div class="news-tags">
        ${item.tags.map(tag => `<span class="news-tag">${tag}</span>`).join('')}
      </div>
    `;

    feed.appendChild(newsItem);
  });
}

// Export data functions
function exportToCSV() {
  const headers = ['Symbol', 'Name', 'Short Interest %', 'Short Interest Shares', 'Days to Cover', 'Price', 'Change %'];
  const rows = stockData.map(stock => [
    stock.symbol,
    stock.name,
    stock.shortInterestPercent,
    stock.shortInterestShares,
    stock.daysToCover,
    stock.price,
    stock.changePercent
  ]);

  const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
  downloadFile(csv, 'ai-short-interest-data.csv', 'text/csv');
}

function exportToJSON() {
  const data = {
    exportDate: new Date().toISOString(),
    stocks: stockData,
    institutionalActivity: institutionalActivity,
    news: newsItems
  };

  const json = JSON.stringify(data, null, 2);
  downloadFile(json, 'ai-short-interest-data.json', 'application/json');
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Open Company Modal
function openCompanyModal(symbol) {
  const stock = stockData.find(s => s.symbol === symbol);
  if (!stock) return;

  const modal = document.getElementById('companyModal');

  // Populate basic info
  document.getElementById('modalCompanyName').textContent = stock.name;
  document.getElementById('modalTicker').textContent = stock.symbol;
  document.getElementById('modalPrice').textContent = `$${stock.price.toFixed(2)}`;
  document.getElementById('modalShortPercent').textContent = `${stock.shortInterestPercent}%`;
  document.getElementById('modalShortShares').textContent = formatNumber(stock.shortInterestShares);
  document.getElementById('modalDaysToCover').textContent = stock.daysToCover;

  // Render historical chart
  renderModalHistoryChart(stock);

  // Filter and display related news
  const relatedNews = newsItems.filter(item =>
    item.tags.some(tag => tag.includes(symbol)) ||
    item.headline.includes(symbol) ||
    item.headline.includes(stock.name.split(' ')[0])
  );

  const newsContainer = document.getElementById('modalNews');
  if (relatedNews.length > 0) {
    newsContainer.innerHTML = relatedNews.map(item => `
      <div class="modal-news-item">
        <div class="modal-news-headline">${item.headline}</div>
        <div class="modal-news-meta">
          <span>${item.source}</span> · <span>${item.time}</span>
        </div>
      </div>
    `).join('');
  } else {
    newsContainer.innerHTML = '<p class="no-data">No recent news for this company</p>';
  }

  // Filter and display institutional activity
  const relatedInstitutional = institutionalActivity.filter(item =>
    item.target.includes(symbol) || item.target.includes(stock.name.split(' ')[0])
  );

  const institutionalContainer = document.getElementById('modalInstitutional');
  if (relatedInstitutional.length > 0) {
    institutionalContainer.innerHTML = relatedInstitutional.map(item => `
      <div class="modal-institutional-item">
        <div class="modal-institutional-name">${item.institution}</div>
        <div class="modal-institutional-action">${item.action}</div>
        <div class="modal-institutional-details">${item.details || item.reason || ''}</div>
      </div>
    `).join('');
  } else {
    institutionalContainer.innerHTML = '<p class="no-data">No institutional activity recorded</p>';
  }

  // Show modal
  modal.style.display = 'flex';
}

// Close Company Modal
function closeCompanyModal() {
  document.getElementById('companyModal').style.display = 'none';
}

// Render Modal History Chart
function renderModalHistoryChart(stock) {
  const canvas = document.getElementById('modalHistoryChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const width = canvas.offsetWidth;
  const height = 250;
  canvas.width = width;
  canvas.height = height;

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  const history = [...stock.history].sort((a, b) => new Date(a.date) - new Date(b.date));
  if (history.length === 0) return;

  // Chart dimensions
  const padding = 40;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  // Find max value for scaling
  const maxValue = Math.max(...history.map(h => h.shortInterestPercent));
  const minValue = Math.min(...history.map(h => h.shortInterestPercent));
  const range = maxValue - minValue;

  // Draw grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = padding + (chartHeight * i) / 5;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Draw axes labels
  ctx.fillStyle = '#9ca3af';
  ctx.font = '11px sans-serif';
  for (let i = 0; i <= 5; i++) {
    const value = maxValue - (range * i) / 5;
    const y = padding + (chartHeight * i) / 5;
    ctx.fillText(value.toFixed(2) + '%', 5, y + 4);
  }

  // Draw line
  ctx.strokeStyle = stock.color;
  ctx.lineWidth = 3;
  ctx.beginPath();

  history.forEach((point, i) => {
    const x = padding + (chartWidth * i) / (history.length - 1 || 1);
    const y = height - padding - (chartHeight * (point.shortInterestPercent - minValue)) / (range || 1);

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }

    // Draw points
    ctx.fillStyle = stock.color;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.stroke();

  // Draw date labels
  ctx.fillStyle = '#9ca3af';
  ctx.font = '10px sans-serif';
  const labelInterval = Math.ceil(history.length / 5);
  history.forEach((point, i) => {
    if (i % labelInterval === 0) {
      const x = padding + (chartWidth * i) / (history.length - 1 || 1);
      const date = new Date(point.date);
      const label = (date.getMonth() + 1) + '/' + date.getDate();
      ctx.fillText(label, x - 15, height - 10);
    }
  });
}

// Setup Event Listeners
function setupEventListeners() {
  // Refresh button
  document.getElementById('refreshBtn').addEventListener('click', () => {
    const btn = document.getElementById('refreshBtn');
    btn.classList.add('spinning');
    
    setTimeout(() => {
      btn.classList.remove('spinning');
      updateAllData();
    }, 1000);
  });
  
  // Close alert
  document.getElementById('closeAlert').addEventListener('click', () => {
    document.getElementById('alertBanner').style.display = 'none';
  });
  
  // Collapse buttons
  document.querySelectorAll('.collapse-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget.dataset.target;
      const content = document.getElementById(target);
      content.classList.toggle('collapsed');
      e.currentTarget.classList.toggle('collapsed');
    });
  });
  
  // Filter buttons - Short Interest
  document.querySelectorAll('.panel-short-interest .filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.panel-short-interest .filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      // Filter logic would go here
    });
  });
  
  // Filter buttons - News
  document.querySelectorAll('.news-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.news-filters .filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const filter = e.target.dataset.filter;
      renderNewsFeed(filter);
    });
  });
  
  // Sortable table headers
  document.querySelectorAll('.sortable').forEach(header => {
    header.addEventListener('click', (e) => {
      const column = e.currentTarget.dataset.sort;
      sortTable(column);
    });
  });
  
  // Auto-refresh toggle
  document.getElementById('autoRefreshToggle').addEventListener('change', (e) => {
    if (e.target.checked) {
      startTickerUpdates();
    } else {
      stopTickerUpdates();
    }
  });

  // Timeframe selector
  document.querySelectorAll('.timeframe-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.timeframe-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      selectedTimeframe = e.target.dataset.timeframe;

      // Show/hide custom date range
      const customDateRange = document.getElementById('customDateRange');
      if (selectedTimeframe === 'custom') {
        customDateRange.style.display = 'flex';
      } else {
        customDateRange.style.display = 'none';
        renderShortInterestTable();
        renderBarChart();
        renderTimeSeriesChart();
        renderVolatilityHeatmap();
      }
    });
  });

  // Apply custom date range
  document.getElementById('applyDateRange').addEventListener('click', () => {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (startDate && endDate) {
      customStartDate = new Date(startDate);
      customEndDate = new Date(endDate);
      renderShortInterestTable();
      renderBarChart();
      renderTimeSeriesChart();
      renderVolatilityHeatmap();
    }
  });

  // Modal close handlers
  document.getElementById('closeModal').addEventListener('click', closeCompanyModal);

  document.getElementById('companyModal').addEventListener('click', (e) => {
    if (e.target.id === 'companyModal') {
      closeCompanyModal();
    }
  });

  // Keyboard handler for modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCompanyModal();
      closeAlertsModal();
    }
  });

  // Alerts modal handlers
  document.getElementById('alertsBtn').addEventListener('click', openAlertsModal);
  document.getElementById('closeAlertsModal').addEventListener('click', closeAlertsModal);

  document.getElementById('alertsModal').addEventListener('click', (e) => {
    if (e.target.id === 'alertsModal') {
      closeAlertsModal();
    }
  });

  document.getElementById('enableNotifications').addEventListener('click', requestNotificationPermission);
  document.getElementById('addAlertRule').addEventListener('click', showAddAlertForm);
  document.getElementById('saveAlert').addEventListener('click', saveAlertRule);
  document.getElementById('cancelAlert').addEventListener('click', hideAddAlertForm);

  // Export menu toggle
  document.getElementById('exportBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const dropdown = document.getElementById('exportDropdown');
    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
  });

  document.addEventListener('click', () => {
    document.getElementById('exportDropdown').style.display = 'none';
  });
}

// Alerts and Notifications
function openAlertsModal() {
  const modal = document.getElementById('alertsModal');

  // Populate stock dropdown
  const stockSelect = document.getElementById('alertStock');
  stockSelect.innerHTML = '<option value="">Select a stock...</option>' +
    stockData.map(stock => `<option value="${stock.symbol}">${stock.symbol} - ${stock.name}</option>`).join('');

  // Update notification status
  updateNotificationStatus();

  // Render alert rules
  renderAlertRules();

  modal.style.display = 'flex';
}

function closeAlertsModal() {
  document.getElementById('alertsModal').style.display = 'none';
  hideAddAlertForm();
}

function updateNotificationStatus() {
  const permissionText = document.getElementById('permissionText');
  const enableBtn = document.getElementById('enableNotifications');

  if (!('Notification' in window)) {
    permissionText.textContent = 'Not supported';
    enableBtn.disabled = true;
  } else {
    permissionText.textContent = Notification.permission;
    enableBtn.disabled = Notification.permission === 'granted';
  }
}

function requestNotificationPermission() {
  if ('Notification' in window) {
    Notification.requestPermission().then(permission => {
      updateNotificationStatus();
      if (permission === 'granted') {
        showNotification('Notifications Enabled', 'You will now receive alerts for your watchlist stocks');
      }
    });
  }
}

function showNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body: body,
      icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">📊</text></svg>'
    });
  }
}

function showAddAlertForm() {
  document.getElementById('addAlertForm').style.display = 'block';
  document.getElementById('addAlertRule').style.display = 'none';
}

function hideAddAlertForm() {
  document.getElementById('addAlertForm').style.display = 'none';
  document.getElementById('addAlertRule').style.display = 'block';
  document.getElementById('alertStock').value = '';
  document.getElementById('alertType').value = 'short_interest_spike';
}

function saveAlertRule() {
  const symbol = document.getElementById('alertStock').value;
  const type = document.getElementById('alertType').value;

  if (!symbol) {
    alert('Please select a stock');
    return;
  }

  const rule = {
    id: Date.now(),
    symbol,
    type,
    enabled: true,
    createdAt: new Date().toISOString()
  };

  alertRules.push(rule);
  localStorage.setItem('alertRules', JSON.stringify(alertRules));

  renderAlertRules();
  hideAddAlertForm();
}

function deleteAlertRule(id) {
  alertRules = alertRules.filter(rule => rule.id !== id);
  localStorage.setItem('alertRules', JSON.stringify(alertRules));
  renderAlertRules();
}

function toggleAlertRule(id) {
  const rule = alertRules.find(r => r.id === id);
  if (rule) {
    rule.enabled = !rule.enabled;
    localStorage.setItem('alertRules', JSON.stringify(alertRules));
    renderAlertRules();
  }
}

function renderAlertRules() {
  const container = document.getElementById('alertRulesList');

  if (alertRules.length === 0) {
    container.innerHTML = '<p class="no-data">No alert rules configured. Add one to get started!</p>';
    return;
  }

  const typeLabels = {
    'short_interest_spike': 'Short Interest Spike >2%',
    'price_change': 'Price Change >5%',
    'news': 'New News Mention'
  };

  container.innerHTML = alertRules.map(rule => {
    const stock = stockData.find(s => s.symbol === rule.symbol);
    return `
      <div class="alert-rule-item ${rule.enabled ? '' : 'disabled'}">
        <div class="alert-rule-info">
          <strong>${rule.symbol}</strong> - ${typeLabels[rule.type]}
        </div>
        <div class="alert-rule-actions">
          <label class="toggle-switch-small">
            <input type="checkbox" ${rule.enabled ? 'checked' : ''} onchange="toggleAlertRule(${rule.id})">
            <span class="toggle-slider-small"></span>
          </label>
          <button class="btn-icon-small" onclick="deleteAlertRule(${rule.id})" title="Delete">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function checkAlerts() {
  alertRules.filter(rule => rule.enabled).forEach(rule => {
    const stock = stockData.find(s => s.symbol === rule.symbol);
    if (!stock) return;

    const previous = previousStockData[stock.symbol];
    if (!previous) return;

    let shouldAlert = false;
    let message = '';

    switch (rule.type) {
      case 'short_interest_spike':
        const siChange = stock.shortInterestPercent - previous.shortInterestPercent;
        if (siChange > 2) {
          shouldAlert = true;
          message = `Short interest spiked by ${siChange.toFixed(2)}%`;
        }
        break;

      case 'price_change':
        const priceChange = Math.abs(((stock.price - previous.price) / previous.price) * 100);
        if (priceChange > 5) {
          shouldAlert = true;
          message = `Price changed by ${priceChange.toFixed(2)}%`;
        }
        break;

      case 'news':
        // Simplified: trigger if there are news items about this stock
        const hasNews = newsItems.some(item =>
          item.tags.some(tag => tag.includes(stock.symbol)) ||
          item.headline.includes(stock.symbol)
        );
        if (hasNews && Math.random() > 0.95) { // Occasional trigger for demo
          shouldAlert = true;
          message = 'New news article mentions this stock';
        }
        break;
    }

    if (shouldAlert) {
      showNotification(`Alert: ${stock.symbol}`, message);
    }
  });

  // Update previous data
  stockData.forEach(stock => {
    previousStockData[stock.symbol] = {
      price: stock.price,
      shortInterestPercent: stock.shortInterestPercent
    };
  });
}

// Sort Table
function sortTable(column) {
  const ascending = currentSort.column === column ? !currentSort.ascending : true;
  currentSort = { column, ascending };
  
  // Remove all sorted classes
  document.querySelectorAll('.sortable').forEach(th => {
    th.classList.remove('sorted', 'desc');
  });
  
  // Add sorted class to current column
  const header = document.querySelector(`[data-sort="${column}"]`);
  header.classList.add('sorted');
  if (!ascending) header.classList.add('desc');
  
  // Sort logic would go here
  // For now, just visual feedback
}

// Start Ticker Updates
function startTickerUpdates() {
  if (tickerUpdateInterval) clearInterval(tickerUpdateInterval);
  
  tickerUpdateInterval = setInterval(() => {
    updateTickerPrices();
    updateLastUpdatedTime();
  }, 3000);
}

// Stop Ticker Updates
function stopTickerUpdates() {
  if (tickerUpdateInterval) {
    clearInterval(tickerUpdateInterval);
    tickerUpdateInterval = null;
  }
}

// Update Ticker Prices
function updateTickerPrices() {
  stockData.forEach(stock => {
    // Simulate small price changes
    const change = (Math.random() - 0.5) * 2;
    stock.price = Math.max(0, stock.price + change);
    stock.changePercent += (Math.random() - 0.5) * 0.2;
  });
  
  renderTickerGrid();
}

// Update Last Updated Time
function updateLastUpdatedTime() {
  const now = Date.now();
  const seconds = Math.floor((now - lastUpdateTime) / 1000);
  document.getElementById('tickerLastUpdated').textContent = `Updated ${seconds}s ago`;
  lastUpdateTime = now;
}

// Update All Data
function updateAllData() {
  renderShortInterestTable();
  renderBarChart();
  renderTimeSeriesChart();
  renderVolatilityHeatmap();
  updateTickerPrices();
}

// Format Number
function formatNumber(num) {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B';
  } else if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

// Format Volume
function formatVolume(num) {
  return formatNumber(num);
}

// YouTube Channel Configuration
const youtubeChannels = {
  'bloomberg': {
    name: 'Bloomberg Technology',
    url: 'https://www.youtube.com/embed/videoseries?list=PL5C99E478C89CFF8F',
    description: 'Bloomberg Markets & Technology - Latest updates on AI sector and tech markets',
    link: 'https://www.youtube.com/@markets'
  },
  'cnbc-tech': {
    name: 'CNBC Technology',
    url: 'https://www.youtube.com/embed/videoseries?list=PLvV6YdJCslYLQOqNNy-Tg4o4OuHa2YO7Q',
    description: 'CNBC Tech Check - Daily coverage of tech stocks, AI developments, and market analysis',
    link: 'https://www.youtube.com/@CNBC'
  },
  'wsj-tech': {
    name: 'WSJ Tech News',
    url: 'https://www.youtube.com/embed/videoseries?list=PLWSi94eNUHYKQF_vxcW2F2-ByLz3Uq7H7',
    description: 'Wall Street Journal Tech News - In-depth tech industry coverage and analysis',
    link: 'https://www.youtube.com/@wsj'
  },
  'two-minute-papers': {
    name: 'Two Minute Papers',
    url: 'https://www.youtube.com/embed/videoseries?list=PLujxSBD-JXgnqDD1n-V30pKtp6Q886x7e',
    description: 'Two Minute Papers - Latest AI research papers explained in an accessible way',
    link: 'https://www.youtube.com/@TwoMinutePapers'
  },
  'ai-explained': {
    name: 'AI Explained',
    url: 'https://www.youtube.com/embed/videoseries?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf',
    description: 'AI Explained - Deep dives into AI developments, models, and industry trends',
    link: 'https://www.youtube.com/@aiexplained-official'
  },
  'yannic-kilcher': {
    name: 'Yannic Kilcher',
    url: 'https://www.youtube.com/embed/videoseries?list=PL1v8zpldgH3pR7LPuidIMklOw3EaBjm0j',
    description: 'Yannic Kilcher - Machine learning research paper reviews and AI news analysis',
    link: 'https://www.youtube.com/@YannicKilcher'
  }
};

// Switch YouTube Channel
function switchYouTubeChannel(channelId) {
  const channel = youtubeChannels[channelId];
  if (!channel) return;

  const iframe = document.getElementById('videoIframe');
  const description = document.getElementById('channelDescription');
  const link = document.getElementById('channelLink');

  // Update iframe source
  iframe.src = channel.url;

  // Update description
  description.textContent = channel.description;

  // Update YouTube link
  link.href = channel.link;
}

// Initialize YouTube Channel Selector
function initYouTubeChannelSelector() {
  const channelSelect = document.getElementById('channelSelect');

  if (channelSelect) {
    channelSelect.addEventListener('change', (e) => {
      switchYouTubeChannel(e.target.value);
    });
  }
}

// Initialize on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}