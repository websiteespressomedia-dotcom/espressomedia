import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.location.hash) return; // a #section link scrolls itself (see Home.jsx)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


