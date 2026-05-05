"use client";

import dynamic from "next/dynamic";
import SmoothScrollWrapper from "@/components/SmoothScrollWrapper";

// Dynamically import all client-side components to avoid SSR issues
const HeroSection = dynamic(() => import("@/components/HeroSection"), { ssr: false });
const CollectionsShowcase = dynamic(() => import("@/components/CollectionsShowcase"), { ssr: false });
const InteractiveProducts = dynamic(() => import("@/components/InteractiveProducts"), { ssr: false });
const BrandStory = dynamic(() => import("@/components/BrandStory"), { ssr: false });
const LuxuryExperience = dynamic(() => import("@/components/LuxuryExperience"), { ssr: false });
const Fabric3DShowcase = dynamic(() => import("@/components/Fabric3DShowcase"), { ssr: false });
const ParticlesBackground = dynamic(() => import("@/components/ParticlesBackground"), { ssr: false });
const LottieSection = dynamic(() => import("@/components/LottieSection"), { ssr: false });
const LookbookSlider = dynamic(() => import("@/components/LookbookSlider"), { ssr: false });
const TheCraftSteps = dynamic(() => import("@/components/TheCraftSteps"), { ssr: false });
const AtelierTour = dynamic(() => import("@/components/AtelierTour"), { ssr: false });

export default function Home() {
  return (
    <SmoothScrollWrapper>
      <main className="relative w-full bg-black text-white overflow-hidden">
        {/* Global Particles Effect */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <ParticlesBackground />
        </div>

        {/* Navigation */}
        <nav className="fixed top-0 left-0 w-full z-50 glass-effect border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="text-3xl font-bold luxury-text gold-gradient">
              VELOUR
            </div>
            <div className="hidden md:flex gap-8 uppercase text-xs tracking-[0.2em] text-gray-400">
              <a href="#collections" className="hover:text-accent-gold transition-colors">Collections</a>
              <a href="#story" className="hover:text-accent-gold transition-colors">Our Story</a>
              <a href="#experience" className="hover:text-accent-gold transition-colors">Experience</a>
              <a href="#contact" className="hover:text-accent-gold transition-colors">Contact</a>
            </div>
            <button className="text-xs uppercase tracking-widest border border-accent-gold px-6 py-2 rounded-full hover:bg-accent-gold hover:text-black transition-all">
              Book Appointment
            </button>
          </div>
        </nav>

        {/* Sections */}
        <div className="relative z-10">
          <HeroSection />

          <div id="collections">
            <CollectionsShowcase />
          </div>

          <TheCraftSteps />

          <div id="lookbook" className="h-[200vh] relative z-20">
            <div className="sticky top-0 h-screen">
              <LookbookSlider />
            </div>
          </div>

          <AtelierTour />

          <InteractiveProducts />

          <div id="story">
            <BrandStory />
          </div>

          <div id="experience">
            <LuxuryExperience />
          </div>

          <Fabric3DShowcase />

          <LottieSection />

          {/* Footer */}
          <footer id="contact" className="relative bg-luxury-black border-t border-gray-900 py-20">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid md:grid-cols-4 gap-12 mb-16">
                {/* Brand */}
                <div className="md:col-span-2">
                  <h3 className="text-4xl font-bold luxury-text gold-gradient mb-4">
                    VELOUR
                  </h3>
                  <p className="text-gray-400 body-text max-w-md mb-6">
                    Maison de Haute Couture. Crafting timeless elegance since 1958.
                  </p>
                  <div className="flex gap-4">
                    {['Instagram', 'Facebook', 'Pinterest', 'Twitter'].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:border-accent-gold hover:text-accent-gold transition-all text-xs"
                      >
                        {social[0]}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <h4 className="text-sm uppercase tracking-wider mb-4 text-accent-gold">Quick Links</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">Collections</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Lookbook</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Stores</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  </ul>
                </div>

                {/* Contact */}
                <div>
                  <h4 className="text-sm uppercase tracking-wider mb-4 text-accent-gold">Contact</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>Paris Atelier</li>
                    <li>+33 1 234 567 89</li>
                    <li>contact@velour.com</li>
                    <li className="pt-2">
                      <button className="text-xs border border-gray-700 px-4 py-2 rounded hover:border-accent-gold hover:text-accent-gold transition-all">
                        Newsletter
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
                <p>© 2026 Velour. All rights reserved.</p>
                <div className="flex gap-6">
                  <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
                  <a href="#" className="hover:text-gray-400 transition-colors">Shipping & Returns</a>
                </div>
              </div>

              {/* Tech Credits */}
              <div className="mt-12 text-center">
                <p className="text-xs text-gray-700 uppercase tracking-wider mb-4">Powered by Modern Web Technologies</p>
                <div className="flex flex-wrap justify-center gap-3 text-[10px] text-gray-800">
                  <span>Next.js</span>
                  <span>•</span>
                  <span>React Three Fiber</span>
                  <span>•</span>
                  <span>GSAP</span>
                  <span>•</span>
                  <span>Framer Motion</span>
                  <span>•</span>
                  <span>Locomotive Scroll</span>
                  <span>•</span>
                  <span>Matter.js</span>
                  <span>•</span>
                  <span>Cannon.js</span>
                  <span>•</span>
                  <span>Vanta.js</span>
                  <span>•</span>
                  <span>TypeIt</span>
                  <span>•</span>
                  <span>Lottie</span>
                  <span>•</span>
                  <span>tsParticles</span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </SmoothScrollWrapper>
  );
}
