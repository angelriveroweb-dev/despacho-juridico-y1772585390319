import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Feedback } from "./pages/Feedback";
import { UserProvider, useUser } from "@/context/UserContext";

import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { config } from "@/config";
import { MobileConversionBar } from "@/components/ui/MobileConversionBar";
import LexFlowWidget from "@/components/LexFlowWidget";


import { useMemo } from "react";

function ChatbotManager() {
    const { name, email, clientId } = useUser();

    // Logic to detect traffic source/metadata
    const query = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : "");

    // Memoize metadata to prevent LexFlowWidget re-initialization on every render
    // NOTE: visitorId is NOT included here. The CDN engine (lexflow-engine) is the
    // sole source of truth for visitor identity. It generates and reads it from localStorage.
    const metadata = useMemo(() => ({
        clientId,
        source: query.get("utm_source") || "direct",
        medium: query.get("utm_medium") || "organic",
        campaign: query.get("utm_campaign") || "none",
        ad_id: query.get("utm_id") || undefined,
        user_name: name || undefined,
        user_email: email || undefined,
        origin: "landing_page"
    }), [clientId, name, email]);

    return (
        <LexFlowWidget
            botId={config.landingClientId}
            metadata={metadata}
            supabaseUrl={config.supabase.url}
            supabaseKey={config.supabase.anonKey}
        />
    );
}

function App() {
    return (
        <UserProvider>
            <Router>
                <div className="relative min-h-screen bg-zinc-950 overflow-x-hidden">
                    <div className="noise-bg" />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/feedback" element={<Feedback />} />
                    </Routes>
                    <Footer />
                    <ChatbotManager />
                    <MobileConversionBar />
                </div>
            </Router>
        </UserProvider>
    );
}

export default App;
