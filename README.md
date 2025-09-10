# Fleet Tracking Dashboard

A modern, real-time dashboard for monitoring fleet vehicles. Built with React, TypeScript, and Vite.

## Features
- Real-time vehicle updates via WebSocket
- Filter vehicles by status (All, Idle, En Route, Delivered)
- View detailed statistics and vehicle info
- Responsive, clean UI

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn

### Installation
npm install

### Running the App
npm run dev
Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure
```
├── App.tsx
├── components/
│   ├── FilterSidebar.tsx
│   ├── VehicleTable.tsx
│   ├── VehicleDetailModal.tsx
│   ├── icons.tsx
│   └── ...
├── hooks/
│   └── useWebSocket.ts
├── services/
│   └── api.ts
├── types.ts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## API
- The app connects to a backend at `https://case-study-26cf.onrender.com` for vehicle and statistics data.
- WebSocket URL: `wss://case-study-26cf.onrender.com`

## Customization
- Update styles in `components/` for branding or layout changes.
- Add new vehicle statuses in `types.ts` and update filtering logic as needed.

