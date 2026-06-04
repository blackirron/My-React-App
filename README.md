# my-react-app
Built while watching the lecture of Bro Code - (https://www.youtube.com/@BroCodez) on React Full Course. 
'Twas fun, got to learn many things, built few web applications in jsx and yeah, went ahead, sat back, relaxed and enjoyed the show - as he says,

but also enjoyed the coding part very well. And the result? Here itis.. 

## React Component Lab

A lightweight, Vite-powered React playground showcasing a collection of fundamental utility components and interactive web applications. This repository serves as a sandbox for mastering React hooks (`useState`, `useEffect`, `useRef`), conditional rendering, and state management.

---

## 🚀 Features & Components

The project includes several isolated, production-ready interactive modules:

* **⏱️ StopWatch (`<StopWatch />`):** A high-precision timer utilizing React lifecycle hooks and references for real-time tracking (Start, Pause, Reset functionality).
* **📝 ToDoApp (`<ToDoApp />`):** A dynamic task-management engine featuring full CRUD capability, array state manipulation, and interactive completion toggles.
* **⏰ DigitalClock (`<DigitalClock />`):** An elegant, real-time ticking clock component synced efficiently via interval-driven state updates.
* **🔢 Counts (`<Counts />`):** A reactive counter layout exploring basic component isolation and local state updating.
* **🔘 Button (`<Button />`):** A reusable UI primitive demonstrating component prop distribution and unified modular styling.

---

## 🛠️ Tech Stack & Architecture

* **Core:** React 18+ (Functional Components + Hooks)
* **Build Tool:** Vite (Ultra-fast Hot Module Replacement)
* **Linter:** ESLint configuration for code quality and formatting consistency.
* **Styling:** Native CSS modular integration (`App.css`, `index.css`).

### Project Directory Structure

```text
MY-REACT-APP/
├── public/                 # Static assets (Vite logo, icons)
├── src/
│   ├── assets/             # Images and design vectors
│   ├── App.jsx             # Main application orchestrator & entry canvas
│   ├── Button.jsx          # Reusable button component
│   ├── Counts.jsx          # Multi-state counter sandbox
│   ├── DigitalClock.jsx    # Real-time clock layout
│   ├── StopWatch.jsx       # Interval-based timekeeper
│   ├── ToDoApp.jsx         # State-driven todo planner
│   ├── index.css           # Global foundational layout styles
│   └── main.jsx            # DOM mounting point for React
├── package.json            # Scripts, project metadata, and dependencies
└── vite.config.js          # Core Vite optimization settings

```

---

## 📦 Local Installation & Setup

Get this repository running locally in just a few steps:

**1. Clone the repository:**

```bash
git clone https://github.com/your-username/react-component-lab.git
cd react-component-lab

```

**2. Install dependencies:**

```bash
npm install

```

**3. Run the local development server:**

```bash
npm run dev

```

Once initialized, navigate to `http://localhost:5173` in your web browser to view the components live.

---

## 💡 How to Swap Components

The main environment is designed for modular swapping. To isolate or test a specific component, modify your `src/App.jsx` file to import and drop the chosen tag into the main return block:

```jsx
import StopWatch from './StopWatch.jsx';
import ToDoApp from './ToDoApp.jsx';

function App() {
  return (
    <>
      {/* Swap your component here to render it in the sandbox */}
      <StopWatch /> 
    </>
  );
}

export default App;

```
