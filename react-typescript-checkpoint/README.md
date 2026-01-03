# 🔷 React + TypeScript Checkpoint

## 📋 Project Description

This project demonstrates the conversion of React components from JavaScript to TypeScript.

## 🎯 Checkpoint Requirements

### Code 01: Greeting Component (Functional Component)

**Original JavaScript:**

```javascript
import React from "react";
const Greeting = ({ name }) => {
  return <div>Hello, {name}!</div>;
};
export default Greeting;
```

**Converted to TypeScript:**

- ✅ Created `interface GreetingProps` with `name: string`
- ✅ Typed component as `React.FC<GreetingProps>`
- ✅ Props are now type-safe

**File:** `src/components/Greeting.tsx`

---

### Code 02: Counter Component (Class Component)

**Original JavaScript:**

```javascript
import React, { Component } from "react";
class Counter extends Component {
  state = { count: 0 };
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}
export default Counter;
```

**Converted to TypeScript:**

- ✅ Created `interface CounterProps` for props
- ✅ Created `interface CounterState` with `count: number`
- ✅ Typed class as `Component<CounterProps, CounterState>`
- ✅ Methods have explicit return types (`: void`)
- ✅ `render()` returns `JSX.Element`

**File:** `src/components/Counter.tsx`

---

## 📂 Project Structure

```
react-typescript-checkpoint/
├── src/
│   ├── components/
│   │   ├── Greeting.tsx       ← Code 01 (Functional Component)
│   │   └── Counter.tsx        ← Code 02 (Class Component)
│   ├── App.tsx               ← Main application
│   ├── App.css               ← Styles
│   └── index.tsx
├── package.json
├── tsconfig.json              ← TypeScript configuration
└── README.md                  ← This file
```

---

## 🚀 Installation & Running

### Install Dependencies

```bash
npm install
```

### Run the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

---

## 📝 Key TypeScript Changes

### For Functional Components (Greeting):

1. **Define Props Interface**

   ```typescript
   interface GreetingProps {
     name: string;
   }
   ```

2. **Type the Component**
   ```typescript
   const Greeting: React.FC<GreetingProps> = ({ name }) => {
     return <div>Hello, {name}!</div>;
   };
   ```

### For Class Components (Counter):

1. **Define Props and State Interfaces**

   ```typescript
   interface CounterProps {}
   interface CounterState {
     count: number;
   }
   ```

2. **Type the Class**
   ```typescript
   class Counter extends Component<CounterProps, CounterState> {
     state: CounterState = { count: 0 };

     increment = (): void => {
       this.setState({ count: this.state.count + 1 });
     };

     render(): JSX.Element {
       return (/* ... */);
     }
   }
   ```

---

## ✅ Benefits of TypeScript

- 🎯 **Type Safety**: Catch errors at compile time
- 📖 **Better Documentation**: Interfaces document the code
- 🔧 **Autocompletion**: IDE provides intelligent suggestions
- 🛡️ **Refactoring**: Safer code refactoring
- 🐛 **Fewer Bugs**: Many bugs caught before runtime

---

## 👨‍💻 Author

Salwa Zouaghi

## 📅 Date

January 2026

---

## 📄 License

This project is for educational purposes.
