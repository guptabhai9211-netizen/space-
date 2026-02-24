import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';

// Simple placeholder pages
const Home = () => <div className="pt-32 text-center text-4xl">Home</div>;
const About = () => <div className="pt-32 text-center text-4xl">About</div>;
const Services = () => <div className="pt-32 text-center text-4xl">Services</div>;
const Projects = () => <div className="pt-32 text-center text-4xl">Projects</div>;
const Contact = () => <div className="pt-32 text-center text-4xl">Contact</div>;

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative">
        <div className="stars" />
        <Navbar/>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}