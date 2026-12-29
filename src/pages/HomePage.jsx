import { Hero } from '../sections/Hero';
import AboutPage from './AboutPage';
import HeritagePage from './HeritagePage';
import HaveliSangeetPage from './HaveliSangeetPage';
import VideosPage from './VideosPage';
import GalleryPage from './GalleryPage';
import ContactPage from './ContactPage';

export function HomePage() {
  return (
    <div>
      <section id="home" className="bg-parchment border-b border-gold/25">
        <Hero />
      </section>

      

      <section id="heritage" className="bg-parchment border-b border-gold/25">
        <HeritagePage />
      </section>

      <section id="haveli-sangeet" className="bg-sandalwood/70 border-b border-gold/25">
        <HaveliSangeetPage />
      </section>

      <section id="videos" className="bg-parchment border-b border-gold/25">
        <VideosPage />
      </section>

      <section id="gallery" className="bg-parchment border-b border-gold/25">
        <GalleryPage />
      </section>
      
      <section id="about" className="bg-sandalwood/70 border-b border-gold/25">
        <AboutPage />
      </section>

      <section id="contact" className="bg-sandalwood/70">
        <ContactPage />
      </section>
    </div>
  );
}

export default HomePage;
