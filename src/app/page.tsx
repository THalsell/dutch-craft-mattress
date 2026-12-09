import Header from "@/src/components/Header";
import Hero from "@/src/components/Hero";
import TrustBadges from "@/src/components/TrustBadges";
import Features from "@/src/components/Features";
import BuiltSmarter from "@/src/components/BuiltSmarter";
import BrandStory from "@/src/components/BrandStory";
import FeaturedCollections from "@/src/components/FeaturedCollections";
import CTASection from "@/src/components/CTASection";
import Footer from "@/src/components/Footer";
import RetailerBanner from "@/src/components/RetailerBanner";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <TrustBadges />
      <Features />
      <BuiltSmarter />
      <BrandStory />
      <FeaturedCollections />
      <CTASection
        theme="charcoal"
        heading="Ready to Experience Better Sleep?"
        description="Browse our complete collection online and have your handcrafted mattress delivered directly to your door."
        buttons={[{ label: "Shop From Home", href: "https://www.shopdutchcraft.com/", external: true }]}
      />
      <RetailerBanner />
      <Footer />
    </div>
  );
}
