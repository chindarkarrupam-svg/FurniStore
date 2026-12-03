import { useEffect } from "react";
import {
  createBrowserRouter,
  Link,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router-dom";
import { FiCheck, FiX } from "react-icons/fi";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { StoreProvider, useStore } from "./context/StoreContext.jsx";
import About from "./pages/About.jsx";
import Categories from "./pages/Categories.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import Shop from "./pages/Shop.jsx";
import Cart from "./pages/Cart.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function ToastBanner() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div className={`toast-banner toast-${toast.tone}`} role="status" aria-live="polite">
      <FiCheck aria-hidden="true" />
      <span>{toast.message}</span>
      <button type="button" onClick={dismissToast} aria-label="Dismiss notification">
        <FiX />
      </button>
    </div>
  );
}

function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ToastBanner />
    </>
  );
}

function NotFound() {
  return (
    <section className="route-page page-shell">
      <div className="route-page-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> Page not found</span>
        <h1>Looks like this room is empty.</h1>
        <p>The page you’re looking for isn’t here. Let’s find our way back home.</p>
        <Link className="button button-dark" to="/">Back to home</Link>
      </div>
    </section>
  );
}

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/shop", element: <Shop /> },
      { path: "/categories", element: <Categories /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/cart", element: <Cart /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    <StoreProvider>
      <RouterProvider router={router} />
    </StoreProvider>
  );
}
