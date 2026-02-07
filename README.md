# CipherKill - Real-time Token Breach Protection System

A premium cyber defense UI designed for enterprise-level security monitoring. This hackathon-level project emphasizes a soft-tech, professional aesthetic with a light technical background, subtle grid accents, and clear mission-control interfaces.

## Features

- **Secure Admin Login Screen** - Glassmorphism login card with cyber background
- **Multi-Factor Verification** - OTP, device authentication, and admin approval options
- **Token Generation** - Animated loading with progress indicator
- **Main Cybersecurity Dashboard** - Real-time monitoring with:
  - Token status and expiry timer
  - Live threat monitor
  - System security level meter
  - Activity logs
- **Breach Detection Screen** - Dramatic red alert UI for security threats
- **CipherKill Activation** - Animated response sequence for threat neutralization

## Design Highlights

- Soft-tech light background with subtle cyber-grid accents
- Professional palette: deep navy, primary blue, security green, alert red
- Clean white cards with subtle shadows and measured motion
- Mission-control hero and AI/Blockchain indicators for security context
- Responsive design with accessible focus states

## Tech Stack

- React 18
- React Router DOM
- Vite
- Modern CSS with animations

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── screens/
│   ├── LoginScreen.jsx
│   ├── MFAVerificationScreen.jsx
│   ├── TokenGenerationScreen.jsx
│   ├── Dashboard.jsx
│   ├── BreachDetectedScreen.jsx
│   └── CipherKillActivationScreen.jsx
├── styles/
│   ├── LoginScreen.css
│   ├── MFAVerificationScreen.css
│   ├── TokenGenerationScreen.css
│   ├── Dashboard.css
│   ├── BreachDetectedScreen.css
│   └── CipherKillActivationScreen.css
├── App.jsx
├── main.jsx
└── index.css
```

## Usage Flow

1. **Login** - Enter admin credentials
2. **MFA Verification** - Select and complete multi-factor authentication
3. **Token Generation** - Wait for secure token generation
4. **Dashboard** - Monitor system security in real-time
5. **Breach Detection** - Automatic threat detection (simulated after 10 seconds)
6. **CipherKill Activation** - Execute security protocol
7. **System Secured** - Return to dashboard

## Design Inspiration

- Apple security and system UI
- Palantir and CrowdStrike enterprise dashboards
- Stripe/Notion clarity and spacing
- Mission-control visual language for security operations

## License

MIT
