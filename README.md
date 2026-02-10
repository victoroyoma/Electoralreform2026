# ElectionWatch Nigeria 🇳🇬

A real-time election monitoring and transparency platform for Nigeria. Track live results, verify polling unit data, and report anomalies to ensure electoral integrity.

![ElectionWatch Dashboard](https://img.shields.io/badge/Status-Live-brightgreen) ![React](https://img.shields.io/badge/React-18.3-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4)

## Features

### 🗳️ Live Results Dashboard
- Real-time election results from 176,846+ polling units
- Interactive geopolitical zone map with drill-down capabilities
- Party performance metrics and vote distribution charts

### ✅ Result Verification
- QR code scanning for instant result verification
- SHA-256 hash validation for data integrity
- Blockchain-anchored result verification

### 📊 Comprehensive Analytics
- Voter turnout statistics by region
- Reporting progress tracking
- Trend analysis and historical comparisons

### 🚨 Anomaly Reporting
- Report electoral irregularities in real-time
- Severity classification (Low/Medium/High)
- Evidence upload support (photos, videos)

### 👨‍💼 Admin Dashboard
- Secure admin portal for election officials
- Result upload and verification workflow
- Anomaly investigation and resolution tools

## Tech Stack

- **Frontend**: React 18.3 + TypeScript 5.6
- **Styling**: Tailwind CSS 3.4 with custom design system
- **Animations**: Framer Motion 11.5
- **Icons**: Lucide React
- **Build Tool**: Vite 6.0
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/electionwatch.git
cd electionwatch

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
electionwatch/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── MetricsDashboard.tsx
│   │   ├── FilterControls.tsx
│   │   ├── RecentResultsFeed.tsx
│   │   └── ...
│   ├── pages/            # Page components
│   │   ├── ElectionDashboard.tsx
│   │   ├── LiveMapPage.tsx
│   │   ├── VerifyPage.tsx
│   │   ├── ReportPage.tsx
│   │   ├── AdminDashboard.tsx
│   │   └── ...
│   ├── hooks/            # Custom React hooks
│   ├── data/             # Static data (states, LGAs)
│   ├── types/            # TypeScript type definitions
│   ├── App.tsx           # Main app component
│   ├── index.tsx         # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html            # HTML template
├── tailwind.config.js    # Tailwind configuration
├── vite.config.ts        # Vite configuration
└── package.json
```

## Demo Credentials

For testing the admin dashboard:
- **Email**: `admin@electionwatch.ng`
- **Password**: `admin123`

## Key Pages

| Route | Description |
|-------|-------------|
| `/` | Main election dashboard with live metrics |
| `/map` | Interactive geopolitical zone map |
| `/verify` | QR code and hash verification |
| `/report` | Anomaly reporting form |
| `/admin` | Admin portal (requires login) |
| `/results` | Searchable results database |
| `/polling-units` | Polling unit browser |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Independent National Electoral Commission (INEC) Nigeria
- Civil society organizations supporting electoral transparency
- Open-source community contributors

---

**Built with ❤️ for Nigerian Democracy**