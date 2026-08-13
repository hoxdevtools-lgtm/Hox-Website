import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import SplashScreen from './components/SplashScreen.jsx';
import WhatsAppWidget from './components/WhatsAppWidget.jsx';
import About from './components/sections/About.jsx';
import AdoDad from './components/sections/AdoDad.jsx';
import AiTutor from './components/sections/AiTutor.jsx';
import Courses from './components/sections/Courses.jsx';
import Faq from './components/sections/Faq.jsx';
import Hero from './components/sections/Hero.jsx';
import LiveSessions from './components/sections/LiveSessions.jsx';
import Projects from './components/sections/Projects.jsx';
import Services from './components/sections/Services.jsx';

export default function App() {
    return (
        <>
            <SplashScreen />
            <Header />

            <main className="main-content">
                <Hero />
                <Courses />
                <LiveSessions />
                <Projects />
                <AiTutor />
                <AdoDad />
                <Services />
                <About />
                <Faq />
            </main>

            <Footer />
            <WhatsAppWidget />
            <ScrollToTop />
        </>
    );
}
