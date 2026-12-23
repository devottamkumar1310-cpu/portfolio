import { useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

// Sub-components
import Header from "./components/Header";
import CurrentlyBuilding from "./components/CurrentlyBuilding";
import Timeline from "./components/Timeline";
import Skills from "./components/Skills";
import About from "./components/About";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
const AdminDashboard = lazy(() => import("./components/admin/AdminDashboard"));

import SEOHead from "./components/SEOHead";

export type TabId = "home" | "projects" | "certificates" | "resume" | "contact" | "admin";

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to head on route changes
  useEffect(() => {
    const view = new URLSearchParams(location.search).get("view");
    const target = location.hash.slice(1) || view;
    if (location.pathname === "/" && target) {
      if (target === "resume") {
        navigate("/resume", { replace: true });
        return;
      }
      const timer = window.setTimeout(() => {
        const section = document.getElementById(target);
        if (section) section.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
        else if (["eve","friday","slayers","nasa-space-apps"].includes(target)) navigate("/projects/"+target,{replace:true});
      }, 300);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname,location.search,location.hash,navigate]);

  // Sync active tab for Header highlight based on pathname
  const getActiveTab = (): TabId => {
    const path = location.pathname;
    if (path === "/" || path === "") return "home";
    if (path.startsWith("/projects")) return "projects";
    if (path.startsWith("/certificates")) return "certificates";
    if (path.startsWith("/resume")) return "resume";
    if (path.startsWith("/contact")) return "contact";
    if (path.startsWith("/admin")) return "admin";
    return "home";
  };

  return (
    <div className="min-h-screen bg-transparent text-[#e5e7eb] font-sans relative selection:bg-cyan-500/20 selection:text-cyan-200 overflow-x-clip flex flex-col justify-between print:bg-white print:text-black">
      
      <div className={location.pathname === "/" ? "portfolio landing" : "portfolio internal"}>
        <Header currentTab={getActiveTab()} />

        {/* Navigation Stage Content Container */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 print:p-0 print:max-w-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={location.pathname === "/resume" ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="print:opacity-100 print:transform-none"
            >
              <Suspense fallback={<p role="status" className="p-12">Loading…</p>}>
              <Routes>
                <Route path="/" element={
                  <div className="home-sections">
                    <SEOHead
                      title="Devottam Kumar | AI &amp; Backend Systems Engineer"
                      description="Devottam Kumar — AI &amp; Backend Systems Engineer and Computer Science &amp; Data Analytics student at IIT Patna. Creator of EVE (Multi-Tenant Inventory Intelligence) and FRIDAY (Adaptive Study Planner). View portfolio."
                      canonicalPath="/"
                    />
                    <Hero />
                    <About />
                    <Projects embedded />
                    <div className="chapters">
                      <CurrentlyBuilding />
                      <Timeline />
                      <Skills />
                      <Certificates embedded />
                      <Contact embedded />
                    </div>
                  </div>
                } />

                {/* Dedicated Projects Showcase & Dynamic Case Studies */}
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<Projects />} />

                {/* Nav views */}
                <Route path="/certificates" element={
                  <>
                    <SEOHead
                      title="Certificates &amp; Verification | Devottam Kumar"
                      description="Verified credentials and hackathon certificates for Devottam Kumar, including NASA Space Apps Challenge 2025."
                      canonicalPath="/certificates"
                    />
                    <Certificates />
                  </>
                } />
                <Route path="/certificates/:id" element={
                  <>
                    <SEOHead
                      title="Certificate Verification | Devottam Kumar"
                      description="Verified credential details and proof of achievement for Devottam Kumar."
                      canonicalPath={location.pathname}
                    />
                    <Certificates />
                  </>
                } />
                <Route path="/resume" element={
                  <>
                    <SEOHead
                      title="Resume | Devottam Kumar — AI &amp; Backend Systems Engineer"
                      description="Official resume and engineering credentials of Devottam Kumar — CS &amp; Data Analytics Student at IIT Patna specializing in AI backends, multi-tenant architectures, and FastAPI."
                      canonicalPath="/resume"
                    />
                    <Resume />
                  </>
                } />
                <Route path="/contact" element={
                  <>
                    <SEOHead
                      title="Contact | Devottam Kumar"
                      description="Get in touch with Devottam Kumar — AI &amp; Backend Systems Engineer at IIT Patna. Open for engineering roles, technical collaborations, and product discussions."
                      canonicalPath="/contact"
                    />
                    <Contact />
                  </>
                } />
                <Route path="/admin" element={<><SEOHead title="Administration" canonicalPath="/admin" description="Portfolio administration" /><AdminDashboard /></>} />

                {/* Wildcard 404 handler */}
                <Route path="*" element={
                  <div className="py-20 text-center space-y-6">
                    <h2 className="text-3xl font-semibold text-white">404 - Not Found</h2>
                    <p className="text-gray-400 text-sm max-w-md mx-auto">
                      The page you are looking for does not exist or has been moved.
                    </p>
                    <button
                      onClick={() => navigate("/")}
                      className="px-4 py-2 bg-white text-black hover:bg-gray-100 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Return Home
                    </button>
                  </div>
                } />
              </Routes>
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Persistent General Footer */}
      <Footer />

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
