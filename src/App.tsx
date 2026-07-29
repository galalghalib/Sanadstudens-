import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { CalculatorSection } from './components/CalculatorSection';
import { WhySanadSection } from './components/WhySanadSection';
import { AiSection } from './components/AiSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [calculatorDetails, setCalculatorDetails] = useState<{
    serviceId: string;
    level: string;
    field: string;
    units: number;
    urgency: string;
  } | null>(null);

  const handleOpenOrderModal = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setCalculatorDetails(null);
    setIsOrderModalOpen(true);
  };

  const handleOpenOrderModalWithCalculator = (details: {
    serviceId: string;
    level: string;
    field: string;
    units: number;
    urgency: string;
  }) => {
    setCalculatorDetails(details);
    setSelectedServiceId(details.serviceId);
    setIsOrderModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsOrderModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#1C2220] flex flex-col font-sans selection:bg-[#063E35] selection:text-[#C7A24A]">
      
      {/* Sticky Top Navbar */}
      <Navbar onOpenOrderModal={handleOpenOrderModal} />

      {/* Main Sections Stack */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection onOpenOrderModal={() => handleOpenOrderModal()} />

        {/* Services Section */}
        <ServicesSection onSelectService={(id) => handleOpenOrderModal(id)} />

        {/* Project Calculator & Instant Quote Section */}
        <CalculatorSection onOpenOrderModalWithDetails={handleOpenOrderModalWithCalculator} />

        {/* Why SANAD Feature Section */}
        <WhySanadSection />

        {/* Responsible AI Workflow Section with Live Research Assistant */}
        <AiSection />

        {/* 4-Step Process Section */}
        <ProcessSection />

        {/* Saudi University Testimonials Section */}
        <TestimonialsSection />

        {/* Accordion FAQ Section */}
        <FaqSection />

        {/* Final Conversion CTA Section */}
        <FinalCtaSection onOpenOrderModal={() => handleOpenOrderModal()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Service Request & Order Builder Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={handleCloseModal}
        preselectedServiceId={selectedServiceId}
        calculatorDetails={calculatorDetails}
      />

    </div>
  );
}
