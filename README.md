# Rewynd - Trading Analytics Dashboard

Rewynd is a Chrome extension for FxReplay traders who want to go beyond backtesting—turn your replay sessions into simulated prop firm challenges and practice hitting profit targets, managing drawdowns, and meeting consistency rules to get funded.

![Rewynd Dashboard](https://img.shields.io/badge/Status-Active-brightgreen)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-v3-orange)
![License](https://img.shields.io/badge/License-MIT-green)

<img width="1382" height="1457" alt="screencapture-localhost-5173-2025-11-25-02_56_12" src="https://github.com/user-attachments/assets/30ebf668-b344-47fb-9388-d12f8d2fab40" />

### 📊 Performance Analytics That Actually Matter

Track what separates funded traders from the rest:

- **Real-time metrics extraction**: From FxReplay—account balance, realized PnL, and complete trade history automatically synced
- **Professional-grade statistics**: Win rate, Average R/R, Profit Factor, Trader Expectancy, Average Win/Loss, Win/Loss Streaks 
- **Smart streak tracking**: Break-even trades won't interrupt your win/loss streaks
- **Enriched Trade History**: Instantly see your risk exposure per trade and hold duration, critical insights you'd otherwise track manually
- **Daily performance snapshots**: With instant PnL, R/R, and win rate overview
- **Interactive performance chart**: Visualizing your account performance over time
- **Built-in trading journal**: With Notion-style editor for documenting your edge

### 🎯 Realistic Prop Firm Challenges

Practice like it's the real thing:

- **Match any firm's rules**: Fully customizable challenge parameters
- **Complete objective tracking**:
  - Minimum trading days & profitable days
  - Profit targets with live progress bars
  - Daily & maximum drawdown limits (static/trailing)
  - Consistency requirements & rule enforcement
- **Visual status indicators**: Know exactly where you stand (active, failed, funded)

### 💾 Privacy-First Data Management

Your edge stays yours:

- 🔒 **100% local storage**: No external servers, no data collection
- 🔄 **Auto-sync after each trade**: Always up to date
- 💾 **Complete backup system**: Export/import sessions, configs, and notes
- 📊 **CSV export**: Analyze your data anywhere
- ⚡ **Manual refresh**: Force sync anytime you need it

## 🛠️ Technology Stack

### Frontend

- **React 19.1.0**: Modern React with latest features
- **Tailwind CSS 4.1.11**: Utility-first CSS framework
- **Zustand 5.0.6**: Lightweight state management
- **Recharts 2.15.4**: Data visualization library
- **Radix UI**: Accessible component primitives
- **Lexical**: Rich text editor for notes

### Chrome Extension

- **Manifest V3**: Latest Chrome extension manifest
- **Content Scripts**: Real-time data extraction from FxReplay
- **Background Service Worker**: Data storage and synchronization
- **Chrome Storage API**: Persistent data storage

### Development Tools

- **Vite 7.0.4**: Fast build tool and development server
- **ESLint**: Code linting and formatting
- **TypeScript**: Type safety and better development experience
- **Cursor**: AI enhanced code writing features

## 📥 Installation

### For Users

#### Option 1: Chrome Web Store (Recommended)
The easiest way to install Rewynd is directly from the Chrome Web Store:
- **[Install Rewynd from Chrome Web Store](https://chromewebstore.google.com/detail/iekanoemnenffcmijcdpflgpclnhccje?utm_source=item-share-cb)**

#### Option 2: Manual Installation (GitHub)
If you prefer to install the extension manually or use a specific release:

1. **Download the latest release**:
   - Go to [Releases](https://github.com/ahmadghoniem/Rewynd/releases)
   - Download the latest `rewynd-extension.zip`

2. **Extract the ZIP file**

3. **Load the extension**:
   - Open your browser and navigate to `chrome://extensions/`
   - Enable **"Developer mode"**
   - Click **"Load unpacked"** and select the extracted `dist` folder

### For Developers

#### Prerequisites

- Node.js 18+
- Chromium-based browser (Chrome, Brave, Edge, Opera, etc.)
- Active FxReplay account

#### Development Setup

1. **Clone and install**

```bash
   git clone https://github.com/ahmadghoniem/Rewynd.git
   cd Rewynd
   pnpm install
```

2. **Build the extension**

```bash
   pnpm run build
```

3. **Load and use the extension**
   - Follow steps 3-4 from the [For Users](#for-users) section above

## 🚀 Usage

### Initial Setup

1. **Open FxReplay Dashboard**
   - Navigate to an active FxReplay backtesting session

2. **Configure Challenge Parameters**
   - Click the "Configuration" button in the analytics dashboard
   - Set your specific challenge requirements:
     - Minimum trading days
     - Minimum profitable days
     - Profit targets
     - Daily drawdown limits
     - Maximum drawdown limits
     - Consistency rule percentage

3. **Sync Your Data**
   - Click the Sync button to extract your trading data
   - If the data looks incorrect, simply click Sync again to refresh

## 🏗️ Project Structure
```text
src/
├── app/                  # Global app configuration and providers
├── assets/               # Static assets (fonts, icons, logos)
├── components/           # Shared UI components and layout
│   ├── layout/           # Global layout elements (Header, Footer)
│   └── ui/               # Reusable UI primitives (Shadcn UI)
├── extension/            # Chrome Extension core scripts
│   ├── background.js     # Background service worker
│   ├── content.js        # Content script for data extraction
│   └── manifest.json     # Extension metadata
├── features/             # Feature-based modules (Bulletproof React pattern)
│   ├── challenge-configuration/ # Challenge targets and rules
│   ├── daily-recap/             # Daily trade summaries
│   ├── objectives-tracking/     # Progress bars and goal status
│   ├── performance-chart/       # Equity curve visualizations
│   ├── performance-metrics/     # Key trading stats (Win rate, R/R, etc.)
│   ├── session-management/      # Data sync and storage logic
│   ├── trade-history/           # Tabular trade data
│   └── trading-journal/         # Rich text notes and editor
├── hooks/                # Global custom React hooks
├── store/                # Global state management (Zustand)
├── types/                # TypeScript interfaces and definitions (WIP)
├── utils/                # Shared utility modules (chrome, math, dates)
│   └── chrome/           # Chrome-specific API wrappers
├── main.tsx              # App entry point
└── index.css             # Global styles
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Disclaimer**: This tool is for educational and analytical purposes only. Trading involves risk, and past performance does not guarantee future results. Always follow your broker's terms and conditions.
