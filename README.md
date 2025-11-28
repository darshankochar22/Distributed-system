# ChronoViz Lab

**Branch:** Computer Science  
**Group No.:** 04  
**Project:** 4. Logical Clock Visualization (Lamport + Vector Clocks)

## Team Members

- **Member 1:** Chanchal Chandra // 231000016
- **Member 2:** Chetankumar S Majjagi // 231000017
- **Member 3:** Darshan Kochar // 231000018
- **Member 4:** Dilpratap // 231000019
- **Member 5:** Divyansh Chauhan // 231000020

---

A modern web application for visualizing and understanding Lamport clocks and Vector clocks in distributed systems. ChronoViz provides an interactive dashboard to simulate and monitor clock synchronization across multiple processes.

## Overview

ChronoViz is a clock visualization laboratory that helps users understand how logical clocks work in distributed systems. The platform simulates three processes (A, B, C) that maintain Lamport time and vector clocks, allowing users to observe how events and message passing affect clock synchronization.

## Features

- **Interactive Process Simulation:** Control three simulated processes with local event generation and inter-process messaging
- **Real-time Clock Visualization:**
  - Lamport Clock Timeline (area chart)
  - Lamport Time per Process (bar chart)
  - Vector Clock Components (stacked bar chart)
  - Vector Clock Evolution (line chart)
- **Event Timeline:** Detailed table showing all events with their Lamport values and vector clock states
- **Clock Alerts:** Notification system for monitoring clock conditions and anomalies
- **Architecture Documentation:** Built-in architecture diagram explaining the system workflow
- **Responsive Design:** Works seamlessly on desktop and mobile devices

## Tech Stack

- **Framework:** Next.js 15.5.6
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4.1.9
- **UI Components:** Radix UI primitives
- **Charts:** Recharts
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Form Handling:** React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/darshankochar22/Distributed-system.git
cd Group_4_Lamport-clock-visualisation
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Main Dashboard

The main dashboard (`/`) provides:

- **Clock Control Console:** Generate local events or send messages between processes
- **Clock Status Panels:** View current Lamport and Vector clock values for each process
- **Visualization Charts:** Monitor clock evolution through various chart types
- **Event Timeline:** Review all generated events in chronological order
- **Reset Button:** Clear all events and reset clocks to initial state

### Architecture Page

Visit `/architecture` to see a visual representation of the ChronoViz system architecture and workflow.

## Architecture

ChronoViz is built on a sophisticated event-driven, reactive architecture that mirrors the distributed systems it simulates. The platform employs a four-layer design pattern that ensures seamless synchronization between user interactions, clock computations, state management, and visual representations.

### The Four-Stage Pipeline

The core architecture follows a unidirectional data flow through four distinct stages:

#### 1. Trigger Layer (User Interface)

The journey begins at the interactive control console where users orchestrate distributed process behaviors. Built with React Server Components and Next.js 15's App Router, this layer captures user intent through intuitive controls:

- Process panels with event generation buttons
- Inter-process messaging controls
- Real-time visualization toggles
- Reset mechanisms for experimental reproducibility

Each interaction is immediately captured and dispatched to the simulation engine, ensuring zero-latency responsiveness.

#### 2. Simulation Engine (Clock Logic Core)

At the heart of ChronoViz lies a deterministic clock computation engine that faithfully implements Lamport and Vector clock algorithms. This stateless computation layer:

- Maintains process state immutability using React's functional update patterns
- Calculates Lamport timestamps using global maximum synchronization
- Performs component-wise vector clock merging for causal ordering
- Generates event snapshots with complete temporal metadata

The engine operates as a pure function, taking current process states and user actions as inputs, and producing new synchronized states as outputs. This design ensures predictable, reproducible simulations that accurately model distributed system behaviors.

#### 3. Broadcast Layer (Reactive State Propagation)

State changes cascade through the application via React's reactive rendering system. The broadcast mechanism ensures:

- Automatic UI updates across all visualization components
- Synchronized chart re-rendering using Recharts' responsive containers
- Real-time event timeline updates
- Instant clock status panel refreshes

The architecture leverages React's virtual DOM diffing and component memoization to minimize unnecessary re-renders, creating a performant experience even with hundreds of simulated events.

#### 4. Persistence & Data Layer

While currently using in-memory state management, the architecture is designed for future backend integration:

- Event snapshots are structured for easy serialization
- Mock data layer (`mock.json`) provides a blueprint for API contracts
- Component architecture supports seamless transition from local state to server-side persistence
- JSON-driven configuration enables dynamic dashboard customization

### Component Architecture

ChronoViz follows a modular, component-based architecture that promotes reusability and maintainability:

#### Presentation Layer

- **Dashboard Layout:** Responsive shell with sidebar navigation and mobile-optimized headers
- **Clock Visualizations:** Specialized chart components (AreaChart, BarChart, LineChart) wrapped in responsive containers
- **Process Panels:** Isolated control units for each simulated process
- **Event Timeline:** Tabular display with virtual scrolling capabilities

#### Logic Layer

- **Clock Computation Functions:** Pure functions implementing Lamport and Vector clock algorithms
- **Event Handlers:** State transformation functions that maintain immutability
- **State Management:** React hooks (`useState`) with functional updates for predictable state transitions

#### UI Primitives

- **Radix UI Components:** Accessible, unstyled primitives for consistent interactions
- **Custom Design System:** Tailwind CSS-based theming with CSS variables for dynamic color schemes
- **Responsive Utilities:** Mobile-first design patterns with breakpoint-aware layouts

### Design Patterns & Principles

1. **Unidirectional Data Flow:** State flows down, events bubble up - ensuring predictable state management
2. **Component Composition:** Small, focused components compose into complex visualizations
3. **Separation of Concerns:** UI, logic, and data layers remain distinct and testable
4. **Immutability:** State updates create new objects rather than mutating existing ones
5. **Declarative Rendering:** UI is a function of state, automatically updating when state changes

### Performance Optimizations

- **Lazy Loading:** Code splitting at the route level using Next.js dynamic imports
- **Memoization:** React.memo and useMemo prevent unnecessary re-computations
- **Virtual Scrolling:** Event timeline handles large datasets efficiently
- **Chart Optimization:** Recharts' built-in performance optimizations for smooth animations

### Future Scalability

The architecture is designed with extensibility in mind:

- Plugin-ready clock algorithms (easy to add new clock types)
- API-ready data layer (`mock.json` structure mirrors REST endpoints)
- Micro-frontend capable (components can be extracted to separate packages)
- Multi-tenant ready (state management can scale to multiple simulation sessions)

This architecture transforms the abstract concepts of distributed systems into an interactive, visual learning experience, making complex temporal relationships tangible and understandable.

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Main dashboard
│   ├── architecture/      # Architecture documentation page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── logical-clocks/   # Clock visualization components
│   ├── dashboard/        # Dashboard UI components
│   ├── ui/              # Reusable UI primitives
│   └── architecture/    # Architecture diagram component
├── data/                 # Mock data and configurations
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── public/               # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## How It Works

### Lamport Clock Logic

1. **Local Events:** When a process generates a local event, its Lamport time is set to the maximum of all process Lamport times plus 1
2. **Send Events:** When sending a message, the sender increments its Lamport time and updates its vector clock component
3. **Receive Events:** When receiving a message, the receiver updates its Lamport time to the maximum of its current time and the sender's time, and merges vector clocks component-wise

### Vector Clock Logic

- Each process maintains a vector clock with one component per process
- On local events, the process increments its own component
- On receive events, the process takes the component-wise maximum with the sender's vector clock, then increments its own component

## Contributing

Contributions are welcome

## License

This project is private and proprietary.


