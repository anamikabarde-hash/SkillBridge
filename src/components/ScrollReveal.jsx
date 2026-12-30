import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll(
        ".reveal"
      );

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      elements.forEach((element) => {
        observer.observe(element);
      });

      window.scrollTo(0, 0);
    }, 100);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return null;
}

export default ScrollReveal;