import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhoWeAre from './components/WhoWeAre';
import WhyXonPulse from './components/WhyXonPulse';
import Architecture from './components/Architecture';
import XonPulseDetails from './components/XonPulseDetails';
import ClickSpark from './components/ui/ClickSpark';
import DarkVeil from './components/ui/DarkVeil';

import Modules from './components/Modules';
import AIOperations from './components/AIOperations';
import PulseInsight from './components/PulseInsight';
import Reports from './components/Reports';
import Captive5 from './components/Captive5';
import UseCases from './components/UseCases';
import DesignedFor from './components/DesignedFor';
import Deployment from './components/Deployment';
import WhyWaveXon from './components/WhyWaveXon';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import ScrollVelocity from './components/ui/ScrollVelocity';
import Footer from './components/Footer';

export default function App() {
  return (
    <ClickSpark
      sparkColor='#22d3ee'
      sparkSize={12}
      sparkRadius={20}
      sparkCount={10}
      duration={500}
    >
      <main className="min-h-screen relative overflow-hidden bg-black font-sans selection:bg-cyan-500 selection:text-slate-900">
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        
        {/* Image 1: Who We Are */}
        <div className="relative overflow-hidden pt-20">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={220} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.1} 
              speed={0.5} 
              scanlineFrequency={1.5}
              warpAmount={0.01}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60"></div>
          </div>
          <WhoWeAre />
        </div>

        {/* Image 2: XonPulse Details */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={210} 
              noiseIntensity={0.03} 
              scanlineIntensity={0.15} 
              speed={0.4} 
              scanlineFrequency={3.0}
              warpAmount={0.03}
            />
          </div>
          <XonPulseDetails />
        </div>

        {/* Image 3: Why XonPulse Exists */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={240} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.1} 
              speed={0.3} 
              scanlineFrequency={2.0}
              warpAmount={0.01}
            />
          </div>
          <WhyXonPulse />
        </div>

        {/* Image 4: Architecture */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={200} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.1} 
              speed={0.5} 
              scanlineFrequency={1.8}
              warpAmount={0.02}
            />
          </div>
          <Architecture />
        </div>

        {/* Image 5: Modules */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={190} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.12} 
              speed={0.4} 
              scanlineFrequency={2.5}
              warpAmount={0.01}
            />
          </div>
          <Modules />
        </div>

        {/* Image 6: AI Operations */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={260} 
              noiseIntensity={0.03} 
              scanlineIntensity={0.15} 
              speed={0.3} 
              scanlineFrequency={2.5}
              warpAmount={0.04}
            />
          </div>
          <AIOperations />
        </div>

        {/* Pulse Insight (New Image) */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={215} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.1} 
              speed={0.4} 
              scanlineFrequency={1.2}
              warpAmount={0.01}
            />
          </div>
          <PulseInsight />
        </div>

        {/* Reports (New Image) */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={230} 
              noiseIntensity={0.03} 
              scanlineIntensity={0.18} 
              speed={0.2} 
              scanlineFrequency={4.0}
              warpAmount={0.05}
            />
          </div>
          <Reports />
        </div>

        {/* Captive5 */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={180} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.1} 
              speed={0.6} 
              scanlineFrequency={2.0}
              warpAmount={0.02}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-40"></div>
          </div>
          <Captive5 />
        </div>

        {/* Use Cases */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={280} 
              noiseIntensity={0.04} 
              scanlineIntensity={0.2} 
              speed={0.2} 
              scanlineFrequency={4.0}
              warpAmount={0.06}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60"></div>
          </div>
          <UseCases />
        </div>

        {/* Industries */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={300} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.1} 
              speed={0.4} 
              scanlineFrequency={2.0}
              warpAmount={0.02}
            />
          </div>
          <DesignedFor />
        </div>

        {/* Deployment */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={220} 
              noiseIntensity={0.03} 
              scanlineIntensity={0.15} 
              speed={0.3} 
              scanlineFrequency={3.0}
              warpAmount={0.04}
            />
          </div>
          <Deployment />
        </div>

        {/* Why WaveXon */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={210} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.1} 
              speed={0.5} 
              scanlineFrequency={1.5}
              warpAmount={0.01}
            />
          </div>
          <WhyWaveXon />
        </div>

        {/* FAQ */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={240} 
              noiseIntensity={0.04} 
              scanlineIntensity={0.2} 
              speed={0.2} 
              scanlineFrequency={5.0}
              warpAmount={0.08}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60"></div>
          </div>
          <FAQ />
        </div>

        {/* Velocity Text Section */}
        <div className="py-20 bg-black relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent opacity-50" />
          <ScrollVelocity 
            texts={[
              'WAVEXON',
              <span>WAVEXON <span className="text-cyan-400 font-bold">CAPTIVE5</span></span>,
              'VISIBILITY MATTERS'
            ]}
            velocity={50}
            className="font-display tracking-tighter uppercase italic opacity-80"
          />
        </div>

        {/* Contact */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-slate-950">
            <DarkVeil 
              hueShift={220} 
              noiseIntensity={0.02} 
              scanlineIntensity={0.15} 
              speed={0.4} 
              scanlineFrequency={2.5}
              warpAmount={0.03}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-40"></div>
          </div>
          <Contact />
        </div>
      </div>

      <Footer />
    </main>
    </ClickSpark>
  );
}

