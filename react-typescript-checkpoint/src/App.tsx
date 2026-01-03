// ============================================
// App.tsx - Main Application
// Demonstrates the use of TypeScript components
// ============================================

import React from "react";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import "./App.css";

/**
 * Main App Component
 *
 * TYPE: React.FC (React Functional Component)
 * No props needed, so no interface required
 */
const App: React.FC = () => {
  return (
    <div className="App">
      {/* ============================================ */}
      {/* Application Header */}
      {/* ============================================ */}
      <header className="app-header">
        <h1>🔷 React + TypeScript Checkpoint</h1>
        <p>JavaScript to TypeScript Conversion Demo</p>
      </header>

      <div className="container">
        {/* ============================================ */}
        {/* CODE 01: Greeting Component */}
        {/* ============================================ */}
        <section className="section">
          <h2>📝 Code 01: Greeting Component (Functional)</h2>
          <div className="demo-box">
            <Greeting name="Alice" />
            <Greeting name="Bob" />
            <Greeting name="Charlie" />
          </div>

          <div className="explanation">
            <h3>TypeScript Changes:</h3>
            <ul>
              <li>
                ✅ Created <code>interface GreetingProps</code>
              </li>
              <li>
                ✅ Typed component as <code>React.FC&lt;GreetingProps&gt;</code>
              </li>
              <li>✅ Props are now type-safe</li>
            </ul>
          </div>
        </section>

        {/* ============================================ */}
        {/* CODE 02: Counter Component */}
        {/* ============================================ */}
        <section className="section">
          <h2>🔢 Code 02: Counter Component (Class)</h2>
          <div className="demo-box">
            <Counter />
            <Counter />
          </div>

          <div className="explanation">
            <h3>TypeScript Changes:</h3>
            <ul>
              <li>
                ✅ Created <code>interface CounterProps</code>
              </li>
              <li>
                ✅ Created <code>interface CounterState</code>
              </li>
              <li>
                ✅ Typed class as{" "}
                <code>Component&lt;CounterProps, CounterState&gt;</code>
              </li>
              <li>✅ Methods have explicit return types</li>
              <li>
                ✅ render() returns <code>JSX.Element</code>
              </li>
            </ul>
          </div>
        </section>
      </div>

      {/* ============================================ */}
      {/* Footer */}
      {/* ============================================ */}
      <footer className="footer">
        <p>✅ Both components successfully converted to TypeScript!</p>
      </footer>
    </div>
  );
};

export default App;
