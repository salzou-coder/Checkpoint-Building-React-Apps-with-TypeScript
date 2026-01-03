// ============================================
// CODE 01: Greeting Component (Functional Component)
// Converted from JavaScript to TypeScript
// ============================================

import React from "react";

// ============================================
// STEP 1: Define Interface for Props
// ============================================

/**
 * Interface GreetingProps
 * Defines the type of props that the Greeting component accepts
 *
 * CHANGE FROM JS:
 * - JavaScript: ({ name }) => we don't know what type "name" is
 * - TypeScript: we explicitly declare that "name" is of type string
 */
interface GreetingProps {
  name: string; // "name" must be a string
}

// ============================================
// STEP 2: Type the Functional Component
// ============================================

/**
 * Greeting Component
 *
 * TYPE SIGNATURE: React.FC<GreetingProps>
 * - React.FC = React Functional Component
 * - <GreetingProps> = This component accepts props defined in GreetingProps
 *
 * CHANGE FROM JS:
 * - JavaScript: const Greeting = ({ name }) => { ... }
 * - TypeScript: const Greeting: React.FC<GreetingProps> = ({ name }) => { ... }
 *
 * @param props - Component properties (name)
 * @returns JSX.Element - A React element
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // ============================================
  // STEP 3: Component Logic (identical to JS)
  // ============================================

  // The component body remains identical
  // TypeScript automatically verifies that "name" is a string
  return <div>Hello, {name}!</div>;
};

// ============================================
// STEP 4: Export Component
// ============================================

/**
 * Default export of the component
 * Identical in JavaScript and TypeScript
 */
export default Greeting;
