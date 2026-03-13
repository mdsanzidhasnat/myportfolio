import { lazy, PropsWithChildren, Suspense, useEffect, useState } from "react";
const About = lazy(() => import("./About"));
const Career = lazy(() => import("./Career"));
const Contact = lazy(() => import("./Contact"));
const Landing = lazy(() => import("./Landing"));
const Navbar = lazy(() => import("./Navbar"));
const SocialIcons = lazy(() => import("./SocialIcons"));
const WhatIDo = lazy(() => import("./WhatIDo"));
const Work = lazy(() => import("./Work"));
import setSplitText from "./utils/splitText";

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, [isDesktopView]);

  return (
    <div className="container-main">
      <Suspense fallback={<div>Loading...</div>}>
        <Navbar />
      </Suspense>
      <Suspense fallback={<div>Loading...</div>}>
        <SocialIcons />
      </Suspense>
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Suspense fallback={<div>Loading...</div>}>
              <Landing>{!isDesktopView && children}</Landing>
            </Suspense>
            <Suspense fallback={<div>Loading...</div>}>
              <About />
            </Suspense>
            <Suspense fallback={<div>Loading...</div>}>
              <WhatIDo />
            </Suspense>
            <Suspense fallback={<div>Loading...</div>}>
              <Career />
            </Suspense>
            <Suspense fallback={<div>Loading...</div>}>
              <Work />
            </Suspense>
            {isDesktopView && (
              <Suspense fallback={<div>Loading....</div>}>
                <TechStack />
              </Suspense>
            )}
            <Suspense fallback={<div>Loading...</div>}>
              <Contact />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
