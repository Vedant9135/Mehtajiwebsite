import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import MobileAppSection from '../components/MobileAppSection';
import WhySection from '../components/WhySection';
import FAQ from '../components/FAQ';
import Support from '../components/Support';

const Home: React.FC = () => {
    return (
        <main className="flex flex-col w-full gap-0 md:gap-0">
            <Hero />
            <Features />
            <MobileAppSection />
            <WhySection />
            <FAQ />
            <Support />
        </main>
    );
};

export default Home;
