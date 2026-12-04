import SiteHeader from "./components/SiteHeader";
import HeroChamber from "./components/HeroChamber";
import PortfolioSections from "./components/PortfolioSections";
import SiteFooter from "./components/SiteFooter";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <SiteHeader />

      <main>
        <HeroChamber />
        <PortfolioSections />
      </main>

      <SiteFooter />
    </div>
  );
}