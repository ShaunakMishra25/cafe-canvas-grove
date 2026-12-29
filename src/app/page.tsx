import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import StickyBottomBar from "@/components/StickyBottomBar";

export default function Home() {
  return (
    <>
      <main className="mx-auto max-w-md space-y-14 px-5 pb-32">
        <HeroSection />
        <MenuSection />
        <BookingForm />
        <Footer />
      </main>
      <StickyBottomBar />
    </>
  );
}
