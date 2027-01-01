import Header from "./components/layouts/header";
import Hero from "./components/sections/home/hero";
import ProblemSection from "./components/sections/home/problem-section";
import ApproachSection from "./components/sections/home/approach-section";
import ServicesSection from "./components/sections/home/services-section";
import WebsiteSystemSection from "./components/sections/home/website-system-section";
import ProcessSection from "./components/sections/home/process-section";
import WhyReleazSection from "./components/sections/home/why-releaz-section";
import FinalCTASection from "./components/sections/home/final-cta-section";
import Footer from "./components/layouts/footer";

export default function Home() {
    return (
        <>
            <Header />
            <div className="group-section">
                <Hero />
                <ProblemSection />
            </div>
            <ApproachSection />
            <ServicesSection />
            <div className="group-section">
                <WebsiteSystemSection />
                <ProcessSection />
            </div>
            <WhyReleazSection />
            <FinalCTASection />
            <Footer />
        </>
    );
}