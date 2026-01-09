import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Service from "./pages/Service";
import LoginForm from "./components/LoginForm";

const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/about", element: <About /> },
  { path: "/contact", element: <Contact /> },
  { path: "/service", element: <Service /> },
  { path: "/login", element: <LoginForm /> }, 
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
