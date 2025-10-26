import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./Compoments/Root/Root.jsx";
import Home from "./Compoments/Pages/Home/Home.jsx";
import Statistics from "./Compoments/Pages/Statistics/Statistics.jsx";
import Dashboard from "./Compoments/Pages/Dashboard/Dashboard.jsx";
import ProductDetails from "./Compoments/Pages/Home/ProductDetails.jsx";
import { CounterProvider } from "./Compoments/Context/Context.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/statistics",
        element: <Statistics></Statistics>,
      },
      {
        path: "/product/:id",
        element: <ProductDetails></ProductDetails>,
        loader: () => fetch("/Data.json"),
      },

      {
        path: "/dashboard",
        element: <Dashboard></Dashboard>,
        // loader: () => fetch("/Data.json"),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CounterProvider>
      <RouterProvider router={router} />
    </CounterProvider>
  </StrictMode>
);
