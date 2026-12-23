import Navbar from "../components/Home/Navbar";
import Hero from "../components/Home/Hero";
import Features from "../components/Home/Features";
import HowItWorks from "../components/Home/HowItWorks";
import Testimonials from "../components/Home/Testimonials";
import Pricing from "../components/Home/Pricing";
import CTA from "../components/Home/CTA";
import Footer from "../components/Home/Footer";

export default function Landing() {
    return (
        <div className="min-h-screen bg-background text-fg font-sans overflow-x-hidden">
            {/* Background decoration */}
            <div className="fixed inset-0 -z-0 grid-bg pointer-events-none opacity-50" />
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-glow blur-[120px] rounded-full pointer-events-none" />

            <div className="relative">
                <Navbar />
                <Hero />
                <Features />
                <HowItWorks />
                <Testimonials />
                <Pricing />
                <CTA />
                <Footer />
            </div>
        </div>
    );
}
