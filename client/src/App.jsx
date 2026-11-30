
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import api from "./services/api";
import FeaturedCourses from "./components/FeaturedCourses";
import CourseCategories from "./components/CourseCategories";
import AboutUs from "./components/AboutUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get("/");
        setBackendStatus(response.data.message);
      } catch (error) {
        setBackendStatus("Backend Connection Failed");
        console.error(error);
      }
    };

    checkBackend();
  }, []);

  return (
    <div className="min-h-screen bg-white">

      <Navbar />

      <Hero />
      <CourseCategories />
      <FeaturedCourses />
      <AboutUs />
      <Testimonials />
      <Contact />

      

      {/* Backend Status */}
      <div className="border-t border-green-200 bg-green-50 p-5 text-center">
        <p className="font-semibold text-green-800">
          Backend Status
        </p>

        <p className="mt-2 text-green-700">
          {backendStatus}
        </p>
      </div>
      <Footer />

    </div>
  );
}

export default App;
