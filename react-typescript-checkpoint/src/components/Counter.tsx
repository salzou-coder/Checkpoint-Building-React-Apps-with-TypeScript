// ============================================
// CODE 02: Counter Component (Class Component)
// Converted from JavaScript to TypeScript
// ============================================

import React, { Component } from "react";

// ============================================
// STEP 1: Define Interfaces for Props and State
// ============================================

/**
 * Interface CounterProps
 * Defines the properties that the Counter component can receive
 * Even if this component has no required props, we define the interface
 * for clarity and future extensibility
 *
 * CHANGE FROM JS:
 * - JavaScript: No explicit definition of props
 * - TypeScript: We declare an interface, even if empty
 */
interface CounterProps {
  // No required props for basic functionality
  // But we can add optional props for customization
}

/**
 * Interface CounterState
 * Defines the structure of the component's state
 * CRUCIAL for class components in TypeScript
 *
 * CHANGE FROM JS:
 * - JavaScript: state = { count: 0 }  // Implicit type
 * - TypeScript: We explicitly define the state type
 *
 * ADVANTAGES:
 * - this.state.count is automatically typed as number
 * - Error if we try to assign a string to count
 * - Autocompletion in the editor
 */
interface CounterState {
  count: number; // The counter must always be a number
}

// ============================================
// STEP 2: Type the Class Component
// ============================================

/**
 * Counter Component (Class Component)
 *
 * TYPE SIGNATURE: Component<CounterProps, CounterState>
 * - Component = React base class
 * - <CounterProps> = First type parameter (Props)
 * - <CounterState> = Second type parameter (State)
 *
 * CHANGE FROM JS:
 * - JavaScript: class Counter extends Component { ... }
 * - TypeScript: class Counter extends Component<CounterProps, CounterState> { ... }
 *
 * This declaration indicates:
 * - The props this component accepts
 * - The structure of the component's state
 */
class Counter extends Component<CounterProps, CounterState> {
  // ============================================
  // STEP 3: Initialize State with Type
  // ============================================

  /**
   * Initial state of the component
   *
   * CHANGE FROM JS:
   * - TypeScript verifies that the state matches CounterState
   * - If we write: state = { count: "0" }, TypeScript generates an error
   *
   * TWO WAYS TO INITIALIZE:
   * 1. Directly (as below)
   * 2. In the constructor (see comment below)
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * ALTERNATIVE: Initialization in Constructor
   *
   * constructor(props: CounterProps) {
   *   super(props);
   *   this.state = {
   *     count: 0
   *   };
   * }
   */

  // ============================================
  // STEP 4: Methods with Explicit Types
  // ============================================

  /**
   * Method to increment the counter
   *
   * TYPE: () => void
   * - () = No parameters
   * - void = Returns nothing
   *
   * CHANGE FROM JS:
   * - JavaScript: increment = () => { ... }
   * - TypeScript: We can add the return type (optional but recommended)
   *
   * NOTE: Using arrow function syntax (=>) ensures that
   * "this" refers to the component instance
   */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // ============================================
  // STEP 5: render Method
  // ============================================

  /**
   * render method
   *
   * CHANGE FROM JS:
   * - The render method structure remains the same
   * - TypeScript automatically infers the return type
   */
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// ============================================
// STEP 6: Export Component
// ============================================

/**
 * Default export of the component
 * Identical in JavaScript and TypeScript
 */
export default Counter;
