import Navbar from "../components/navbar";

import HeroSectionNew from "../components/HeroSectionNew";
import TrustBadge from "../components/TrustBadge";
import CategorySection from "../components/CategorySection";
import PromoBanner from "../components/promoBanner";
import Footer from "../components/Footer";

function Home() {
    return (
        <div className="min-h-screen bg-white text-slate-800">

            <Navbar />

         

            <HeroSectionNew />

            <TrustBadge />

            <CategorySection />

            <PromoBanner />

            <Footer />

        </div>
    );
}

export default Home;