import { ReactNode } from "react";
import Navbar from "@/components/shell/Navbar";
import Footer from "@/components/shell/Footer";
import ScrollToTop from "@/components/shell/ScrollToTop";
import PageTransition from "@/components/shell/PageTransition";
import ScrollReveal from "@/components/shell/ScrollReveal";

interface SiteLayoutProps {
  children: ReactNode;
}

const SiteLayout = ({ children }: SiteLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      <ScrollToTop />
      <ScrollReveal />
      <Navbar />
      <main
        id="main-content"
        className="flex-grow outline-none"
        tabIndex={-1}
      >
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
};

export default SiteLayout;
