# useContext Hook Demo Project

This project demonstrates how to use React's `useContext` hook to manage global state and avoid prop drilling.

## 🎯 What You'll Learn

- How to create and use React Context
- How to implement a custom hook with useContext
- How to share state across multiple components
- How to update context values from any component
- Best practices for context usage

## 🏗️ Project Structure

```
src/
├── context/
│   └── ThemeContext.jsx    # Context creation and provider
├── components/
│   ├── Header.jsx          # Uses context for theme switching
│   ├── MainContent.jsx     # Uses context for user data
│   └── Sidebar.jsx         # Uses context for theme display
├── App.jsx                 # Wraps everything in ThemeProvider
└── App.css                 # Styling
```

## 🔧 How useContext Works

### 1. **Context Creation** (`ThemeContext.jsx`)

```jsx
// Step 1: Create the context
const ThemeContext = createContext();

// Step 2: Create provider component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  // ... other state and functions

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Step 3: Custom hook for easy usage
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
```

### 2. **Provider Setup** (`App.jsx`)

```jsx
function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Header />
        <div className="content-wrapper">
          <MainContent />
          <Sidebar />
        </div>
      </div>
    </ThemeProvider>
  );
}
```

### 3. **Using Context** (Any component)

```jsx
const Header = () => {
  const { theme, userName, themeStyles, toggleTheme } = useTheme();

  return (
    <header style={{ backgroundColor: themeStyles.backgroundColor }}>
      {/* Component content */}
    </header>
  );
};
```

## 🚀 Features Demonstrated

### ✅ **Theme Switching**

- Toggle between Light and Dark themes
- All components automatically update their styling
- Smooth transitions between themes

### ✅ **Shared State**

- User name is shared across all components
- Update name from any component
- No prop drilling needed

### ✅ **Context Benefits**

- **No Prop Drilling**: Data flows directly to components
- **Clean Code**: No need to pass props through multiple levels
- **Global State**: Shared state across the entire app
- **Easy Maintenance**: Centralized state management

## 🎮 How to Use

1. **Start the development server:**

   ```bash
   npm run dev
   ```

2. **Try the features:**
   - Click "Toggle Theme" to switch between Light and Dark
   - Use individual theme buttons (Light, Dark)
   - Update the user name in the main content area
   - Watch how all components update simultaneously

## 📚 Key Concepts

### **Context vs Props**

- **Props**: Pass data down through component tree (prop drilling)
- **Context**: Share data globally without passing through intermediate components

### **Provider Pattern**

- Wrap your app with a context provider
- All child components can access the context
- Provider manages the state and provides functions to update it

### **Custom Hooks**

- Create reusable hooks that use useContext
- Provides better error handling and developer experience
- Makes context usage more intuitive

## 🔍 What to Observe

1. **Theme Changes**: Notice how all components update their colors simultaneously
2. **Name Updates**: Change the name in MainContent and see it update in Header
3. **No Props**: See how components access data without receiving props
4. **Clean Code**: Notice the simplicity of component implementations

## 🎯 Learning Outcomes

After working with this demo, you'll understand:

- When to use useContext vs props
- How to structure context providers
- How to create custom hooks for context
- Best practices for context usage
- How to avoid common context pitfalls

## 🚀 Next Steps

Try these modifications to deepen your understanding:

1. Add more context values (user preferences, settings, etc.)
2. Create multiple contexts for different concerns
3. Add localStorage to persist theme preferences
4. Implement context with useReducer for complex state
5. Add error boundaries around context usage

Happy learning! 🎉
