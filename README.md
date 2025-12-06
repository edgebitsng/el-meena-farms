# el-meena-farms

Agricultural management and IoT monitoring platform built with React, Vite, and Tailwind CSS.

## Tech Stack

- **Frontend:** React 19.2.0, Vite 7.2.4
- **Styling:** Tailwind CSS 3.4.17 with @tailwindcss/postcss 4.1.17
- **Charts:** Chart.js 4.5.1 with react-chartjs-2
- **Icons:** React Icons 5.5.0
- **Developer Tools:** ESLint 9.39.1

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── dashboard/
│   │   ├── ClusterManager.jsx
│   │   ├── IoTManager.jsx
│   │   ├── StaffManager.jsx
│   │   ├── FundingManager.jsx
│   │   ├── Marketplace.jsx
│   │   ├── AnalyticsReports.jsx
│   │   └── WeatherStation.jsx
│   ├── Charts/
│   │   └── SensorChart.jsx
│   ├── PlantAnimation.jsx
│   └── SideBar.jsx
├── pages/
│   ├── Dashboard.jsx
│   └── LandingPage.jsx
├── context/
│   └── AgroContext.jsx
├── App.jsx
└── main.jsx
```

## License

MIT
