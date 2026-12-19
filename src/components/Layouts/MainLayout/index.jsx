import { useState } from "react";
import { Outlet } from "react-router-dom";
import DotBackground from "@/components/Background";
import Header from "@/components/Layouts/LandingLayout/Sections/Header";
import Footer from "@/components/Layouts/LandingLayout/Sections/Footer";
import navbarContent from "@/contents/landing-page/navbar/navbar.json";
import footerContent from "@/contents/landing-page/footer/footer.json";

function MainLayout() {
  const [heroId, setHeroId] = useState("hero");

  const headerData = navbarContent?.navbar || navbarContent;
  const footerData = footerContent?.footer || footerContent;

  return (
    <div className="relative flex min-h-screen flex-col">
      <DotBackground />
      <Header data={headerData} heroId={heroId} />
      <main className="flex-1">
        <Outlet context={{ setHeroId }} />
      </main>
      <Footer data={footerData} />
    </div>
  );
}

export default MainLayout;
