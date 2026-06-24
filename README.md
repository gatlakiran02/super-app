# The Super App

A multi-feature React application built with Vite, Tailwind CSS, and Zustand.

## Features
- **Registration**: Multi-field form with real-time validation.
- **Categories**: Interactive selection of personal interests (min 3).
- **Dashboard**: Modular grid featuring Weather, News, Timer, Notes, and Profile widgets.
- **Entertainment**: Movie discovery rows based on interests with high-fidelity detail modals.

## Tech Stack
- **Frontend**: React.js (Vite)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router DOM

## Getting Started

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) (v18+) installed.
2. **Install Dependencies**:
   ```bash
   cd super-app
   npm install
   ```
3. **Configure API Keys**: Open `src/services/apiServices.js` and replace the placeholder keys with your actual keys for:
   - NewsAPI
   - OpenWeatherMap (Sample provided)
   - OMDB (Sample provided)
4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## Design Reference
The UI follows a premium dark-mode aesthetic with vibrant green (`#72DB73`) and red (`#FF2929`) accents, consistent with the project's Figma guidelines.
