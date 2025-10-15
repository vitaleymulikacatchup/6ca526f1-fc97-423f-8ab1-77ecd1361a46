"use client";
import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Lightbulb, HelpCircle, BarChart3, CloudLock, Clock, Star } from 'lucide-react';

const assetMap = [
  { "id": "hero-bg", "url": "https://images.pexels.com/photos/34234336/pexels-photo-34234336.png?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Business team having a casual meeting on a rooftop terrace with a cityscape view." },
  { "id": "feature-image", "url": "https://images.pexels.com/photos/5257759/pexels-photo-5257759.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Four colleagues brainstorming around a laptop in a bright, modern office setting." },
  { "id": "contact-image", "url": "https://images.pexels.com/photos/34239106/pexels-photo-34239106.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "modern office workspace - Photo by Jakub Zerdzicki" }
];

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal 
          brandName="Your SaaS"
          buttonText="Join Now"
          buttonVariant="text-stagger"
        />
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <HeroSplit
            title="Welcome to Your SaaS"
            description="Elevate your productivity with our cutting-edge solutions."
            imageSrc={assetMap.find(a => a.id === "hero-bg")?.url}
            buttons={[{ text: "Get Started", href: "about" }, { text: "Learn More", href: "contact" }]}
          />
        </div>
      </div>
      <div id="about" data-section="about" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <SplitAbout
            bulletPoints={[
              { title: "Innovation", description: "We are committed to innovation and excellence.", icon: Lightbulb },
              { title: "Support", description: "Our support team is here to help you 24/7.", icon: HelpCircle }
            ]}
            imageSrc={assetMap.find(a => a.id === "feature-image")?.url}
          />
        </div>
      </div>
      <div id="feature" data-section="feature" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FeatureCardTwo
            features={[
              { title: "Advanced Analytics", description: "Gain insights into your data with our analytics tools.", icon: BarChart3 },
              { title: "Secure Cloud", description: "Your data is safe with our secure cloud infrastructure.", icon: CloudLock }
            ]}
          />
        </div>
      </div>
      <div id="pricing" data-section="pricing" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <PricingCardOne
            title="Choose Your Plan"
            plans={[
              { id: "basic", price: "$10/mo", subtitle: "Ideal for individuals", features: ["Access to basic features", "Email support"], badge: "Starter", badgeIcon: Clock },
              { id: "pro", price: "$20/mo", subtitle: "Perfect for small teams", features: ["All basic features", "Priority support", "Advanced analytics"], badge: "Popular", badgeIcon: Star }
            ]}
          />
        </div>
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ContactSplit
            tag="Newsletter"
            title="Stay Updated"
            description="Subscribe for the latest updates."
            imageSrc={assetMap.find(a => a.id === "contact-image")?.url}
            buttonText="Subscribe"
          />
        </div>
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FooterLogoEmphasis
            logoText="Your SaaS"
            columns={[
              { items: [{ label: "Features", href: "features" }, { label: "Pricing", href: "pricing" }] },
              { items: [{ label: "About", href: "about" }, { label: "Contact", href: "contact" }] }
            ]}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}