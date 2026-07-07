import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AICheckerSection from "./components/AICheckerSection";
import ARPostureScanner from "./components/ARPostureScanner";
import ExerciseLibrary from "./components/ExerciseLibrary";
import Shop from "./components/Shop";
import BodyPainMap from "./components/BodyPainMap";
import Conditions from "./components/Conditions";
import PatientPortal from "./components/PatientPortal";
import FamilyDashboard from "./components/FamilyDashboard";
import Testimonials from "./components/Testimonials";
import Authority from "./components/Authority";
import Academy from "./components/Academy";
import BlogHub from "./components/BlogHub"; // 1. ब्लॉग हब इम्पोर्ट किया
import UrbanCarePlus from "./components/UrbanCarePlus";
import Awards from "./components/Awards";
import PartnerWithUs from "./components/PartnerWithUs";
import BiharNetworkMap from "./components/BiharNetworkMap"; // 2. बिहार रिहैब नेटवर्क मैप इम्पोर्ट किया
import Packages from "./components/Packages";
import Footer from "./components/Footer";
import SymptomChecker from "./components/SymptomChecker";
import ExitIntentPopup from "./components/ExitIntentPopup";
import BookingSystem from "./components/BookingSystem";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AICheckerSection />
      <ARPostureScanner />
      <Shop />
      <BodyPainMap />
      <Conditions />
      <PatientPortal />
      <FamilyDashboard />
      <Testimonials />
      <Authority />
      <Academy />

      {/* क्लीनिकल अथॉरिटी ब्लॉग सेक्शन (SEO के लिए बेस्ट स्थान) */}
      <BlogHub />

      <UrbanCarePlus />
      <Awards />
      <PartnerWithUs />

      {/* स्टेट-वाइड एक्सपेंशन के लिए सर्टिफाइड पार्टनर क्लीनिक नेटवर्क */}
      <BiharNetworkMap />

      <Packages />
      <Footer />
      <SymptomChecker />
      <ExitIntentPopup />
    </main>
  );
}