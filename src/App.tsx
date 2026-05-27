import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import { createContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import ProductsPage from "./pages/ProductPage";
import Layout from "./components/Layout/Layout";
import { CounterContexxt } from "./components/Contexts/CounterContext";
import NewPage from "./pages/newpage";

type ThemeContextType = {
  theme: string;
  setTheme: Dispatch<SetStateAction<string>>;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: ProductsPage },
      { path: ":category", Component: ProductsPage },
      { path: "newpage", Component: NewPage }
    ]
  }
]);

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [number, setNumber] = useState(0);

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <CounterContexxt.Provider value={{ number, setNumber }}>
        <RouterProvider router={router} />
      </CounterContexxt.Provider>
    </ThemeContext.Provider>
  );
}

export { ThemeContext };
export default App;