import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { CustomCursor } from "@/components/features/CustomCursor";

export function Home() {
    return (
        <main className="relative selection:bg-[#D4AF37] selection:text-black">
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <Contact />
            {/* Footer is usually outside Routes in App.tsx, but Blueprint lists it in structure. 
                If App.tsx already has Footer, we rely on that, but here we ensure strict structure order if needed.
                Based on App.tsx context, Footer is global. We will assume App.tsx handles global layout 
                but strictly following the 'site_structure' list implies these are the main content blocks.
            */}
            
            {/* Active Features */}
            <CustomCursor />
        </main>
    );
}