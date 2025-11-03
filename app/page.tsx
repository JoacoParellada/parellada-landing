import Servicios from "./sections/Servicios/Servicios";
import Hero from "./sections/Hero/Hero";
import InfoBanner from "./components/InfoBanner/InfoBanner";
import Contacto from "./sections/Contacto/Contacto";

import Nosotros from "./sections/Nosotros/Nosotros";
import HomenajeBanner from "./components/BrandBanner/BrandBanner";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <InfoBanner />
        <Nosotros />
        <HomenajeBanner />
        <Servicios />
        <Contacto />
      </main>
    </>
  );
}
