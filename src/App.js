import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import LandingPage from './Pages/LandingPage';
import Navigation from './Components/Navigation';
import Footer from './Components/Footer';
import AboutMe from './Pages/AboutMe';
import ChatApp from './Components/Terminalchat/ChatApp';
import AnniversaryPage from './Pages/AnniversaryPage';

// Routes that should render without the top navigation and footer
const HIDE_LAYOUT_PATHS = ["/se-chat", "/anniversary"];

function Layout() {
  const location = useLocation();

  // Hide layout for /se-chat, /se-chat/:roomCode and /anniversary
  const hideLayout = HIDE_LAYOUT_PATHS.some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <>
      {!hideLayout && <Navigation />}

      <div className='main'>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about-me" element={<AboutMe />} />
          <Route path="/se-chat" element={<ChatApp />} />
          <Route path="/se-chat/:roomCode" element={<ChatApp />} />
          <Route path="/anniversary" element={<AnniversaryPage />} />
        </Routes>
      </div>

      {!hideLayout && (
        <section id="contact-section">
          <Footer />
        </section>
      )}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;