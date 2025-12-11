# Netvisor Fraud Detection Dashboard

A modern fraud detection and review queue interface built with React, TypeScript, and Tailwind CSS.

## Features

- **Dashboard**: Financial overview with key metrics and alerts
- **Flagged Transactions**: Review queue for suspicious transactions with approve/reject workflow
- **Anti-Fraud Settings**: Configure blacklist rules and country restrictions
- **Real-time Notifications**: Toast notifications for transaction actions
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

- React 19.0.0
- TypeScript
- Vite 6.2.0
- Tailwind CSS 4.0.9
- Lucide React (icons)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

- `/src/components/generated/` - Main UI components
- `/src/components/generated/types/` - TypeScript type definitions
- `/src/components/generated/mocks/` - Mock data for development

## Deployment

This project is configured for deployment on Vercel. See `vercel.json` for configuration.
