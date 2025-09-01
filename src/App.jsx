// import { Home } from 'lucide-react'
import "./App.css";
import Additional from "./components/Additional";
import Benefits from "./components/Benefits";
import Header from "./components/Header";
import Home from "./components/Home";
import Feedback from "./components/Feedback";
import Platform from "./components/Platform";
import Plans from "./components/Plans";
import Faq from "./components/Faq";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <div className="bg-[#030410]">
        <Header />
        <Home />
        <Benefits />
        <Additional />
        <Feedback />
        <Platform />
        <Plans />
        <Faq />
        <Footer />
      </div>
    </>
  );
}

export default App;
