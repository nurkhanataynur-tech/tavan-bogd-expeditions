import React, { useEffect } from "react";
import "@/App.css";
import Lenis from "lenis";
import { Toaster } from "@/components/ui/sonner";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import ElevationStory from "@/components/site/ElevationStory";
import Packages from "@/components/site/Packages";
import Highlights from "@/components/site/Highlights";
import Itinerary from "@/components/site/Itinerary";
import Gallery from "@/components/site/Gallery";
import Booking from "@/components/site/Booking";
import Footer from "@/components/site/Footer";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-abyss px-6 text-center">
          <p className="max-w-md font-body text-slate-300">
            Хуудас ачаалахад асуудал гарлаа. Хуудсаа дахин ачаална уу.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true });
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <ErrorBoundary>
      <div className="grain relative min-h-screen bg-abyss font-body text-slate-200">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <ElevationStory />
          <Packages />
          <Highlights />
          <Itinerary />
          <Gallery />
          <Booking />
        </main>
        <Footer />
        <Toaster position="top-center" theme="dark" />
      </div>
    </ErrorBoundary>
  );
}

export default App;
