import { useEffect, useRef } from "react";

export default function CookieDeclaration() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const script = document.createElement("script");
    script.id = "CookieDeclaration";
    script.src =
      "https://consent.cookiebot.com/2b542c20-8966-43bb-8bd0-9bc7d3411b72/cd.js";
    script.type = "text/javascript";
    script.async = true;

    containerRef.current.appendChild(script);
  }, []);

  return (
    <div className="page">
      <h1>Cookie Declaration</h1>
      <div ref={containerRef} id="CookieDeclarationWrapper" />
    </div>
  );
}