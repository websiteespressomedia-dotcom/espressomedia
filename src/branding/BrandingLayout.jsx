
import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import IntroAnimation from "./components/IntroAnimation.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

export default function BrandingLayout() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <>
      <ScrollToTop />

      <div className="bg-[#fbf8f3] text-[#2c1e16] min-h-screen selection:bg-[#cca027] selection:text-[#fbf8f3]">

        {!introFinished && (
          <IntroAnimation
            onComplete={() => setIntroFinished(true)}
          />
        )}

        <CustomCursor />

        <div
          style={{
            opacity: introFinished ? 1 : 0,
            transition: "opacity 0.5s ease-in",
          }}
        >
          <Navbar />
          <Home />
        </div>

      </div>
    </>
  );
}
