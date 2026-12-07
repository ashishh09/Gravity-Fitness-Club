/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TrainingProgram } from './data/gymData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { TrainingSection } from './components/TrainingSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationAndEnquirySection } from './components/LocationAndEnquirySection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedInterest, setSelectedInterest] =
    useState<TrainingProgram['interestValue']>('General Fitness');

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <FacilitiesSection />
        <TrainingSection onSelectInterest={setSelectedInterest} />
        <WhyChooseSection />
        <GallerySection />
        <ReviewsSection />
        <LocationAndEnquirySection selectedInterest={selectedInterest} />
      </main>
      <Footer />
    </div>
  );
}
