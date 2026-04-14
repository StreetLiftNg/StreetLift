/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X,
  ArrowUpDown,
  Home, 
  Route, 
  Wallet as WalletIcon, 
  User, 
  Menu, 
  Bell, 
  Search, 
  ArrowRight, 
  Star, 
  Bus, 
  Verified, 
  Navigation, 
  MapPin, 
  Layers, 
  LocateFixed, 
  Plus,
  CheckCircle,
  ReceiptText,
  Banknote,
  AlertTriangle,
  LogOut,
  ChevronRight,
  Wallet,
  Wifi,
  PlusCircle,
  CreditCard,
  LayoutDashboard,
  Compass,
  UserCircle,
  BusFront,
  Moon,
  Sun
} from 'lucide-react';

// --- Types ---
type Screen = 'splash' | 'onboarding' | 'login' | 'home' | 'history' | 'wallet' | 'profile' | 'menu' | 'booking_confirmation';

interface Booking {
  busId: string;
  route: string;
  seatNumber: string;
  departureTime: string;
  from: string;
  to: string;
}

// --- Components ---

const BottomNav = ({ active, onNavigate }: { active: Screen, onNavigate: (s: Screen) => void }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'history', label: 'Trips', icon: Route },
    { id: 'wallet', label: 'Wallet', icon: WalletIcon },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 glass-overlay rounded-t-[2rem] shadow-[0_-4px_24px_rgba(229,226,225,0.08)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as Screen)}
            className={`flex flex-col items-center justify-center p-2 transition-all duration-300 active:scale-90 ${
              isActive ? 'text-primary bg-gradient-to-tr from-primary/10 to-primary-container/10 rounded-full' : 'text-on-surface hover:text-primary'
            }`}
          >
            <Icon size={24} fill={isActive ? "currentColor" : "none"} />
            <span className="font-label text-[10px] uppercase tracking-widest font-bold mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

const Header = ({ title, onMenuClick, showProfile = true, profileImage = "https://picsum.photos/seed/alex/100/100" }: { title: string, onMenuClick?: () => void, showProfile?: boolean, profileImage?: string }) => (
  <header className="sticky top-0 z-50 bg-surface flex justify-between items-center w-full px-6 py-4">
    <div className="flex items-center gap-4">
      <button onClick={onMenuClick} className="text-primary hover:opacity-80 transition-opacity active:scale-95 duration-200">
        <Menu size={24} />
      </button>
      <h1 className="font-headline font-black tracking-[0.1em] text-xl text-primary uppercase">{title}</h1>
    </div>
    {showProfile && (
      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 cursor-pointer hover:opacity-80 transition-opacity">
        <img 
          src={profileImage} 
          alt="User" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    )}
  </header>
);

// --- Screens ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#1c1b1b_0%,#131313_100%)] overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img 
          src="https://picsum.photos/seed/citynight/1920/1080" 
          className="w-full h-full object-cover grayscale brightness-50"
          alt="City Night"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-surface/80"></div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center space-y-8 px-6"
      >
        <div className="relative w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl"></div>
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-primary-container flex items-center justify-center shadow-lg">
            <Bus className="text-on-primary" size={48} />
          </div>
        </div>
        
        <div className="text-center space-y-2">
          <h1 className="font-headline font-black text-5xl tracking-[0.2em] text-transparent bg-clip-text metallic-glow uppercase">
            STREETLIFT
          </h1>
          <p className="font-label text-on-surface-variant text-sm tracking-[0.4em] uppercase font-bold opacity-60">
            Premium Transit Experience
          </p>
        </div>
        
        <div className="mt-12 w-48 h-[2px] bg-outline-variant/20 relative overflow-hidden rounded-full">
          <motion.div 
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-transparent via-primary to-transparent"
          />
        </div>
      </motion.div>
      
      <div className="absolute bottom-12 z-10 flex flex-col items-center space-y-4">
        <div className="flex items-center space-x-3 text-secondary">
          <Verified size={18} />
          <span className="font-label text-[10px] uppercase tracking-widest font-bold">Secure Access Encrypted</span>
        </div>
      </div>
    </main>
  );
};

const OnboardingScreen = ({ onNext }: { onNext: () => void }) => {
  return (
    <main className="relative h-screen flex flex-col items-center justify-end overflow-hidden">
      <header className="bg-surface flex justify-between items-center w-full px-6 py-6 z-50 fixed top-0">
        <span className="text-xl font-black tracking-[0.1em] text-primary uppercase font-headline">STREETLIFT</span>
        <button onClick={onNext} className="text-on-surface font-label text-[10px] uppercase tracking-widest font-bold hover:opacity-80 transition-opacity">
          Skip
        </button>
      </header>

      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10"></div>
        <img 
          className="w-full h-full object-cover grayscale-[0.2] brightness-75" 
          src="https://picsum.photos/seed/bus/1920/1080" 
          alt="Bus"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 w-full max-w-2xl px-8 text-center md:text-left md:ml-12 md:mr-auto pt-32 pb-24">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high/40 backdrop-blur-md border border-outline-variant/15">
            <Star className="text-primary" size={14} fill="currentColor" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-primary font-label">The Future of Transit</span>
          </div>
          <h1 className="font-headline font-extrabold text-5xl md:text-7xl text-on-surface leading-tight tracking-tight">
            Track Your <span className="text-primary italic">Transit.</span>
          </h1>
          <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed max-w-xl">
            Experience the next generation of urban mobility. Track your rides in real-time with reliable data and precision-mapped routes.
          </p>
          
          <div className="flex gap-2 py-4 justify-center md:justify-start">
            <div className="h-1.5 w-8 rounded-full metallic-glow"></div>
            <div className="h-1.5 w-2 rounded-full bg-surface-container-highest"></div>
            <div className="h-1.5 w-2 rounded-full bg-surface-container-highest"></div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button onClick={onNext} className="metallic-glow text-on-primary px-12 py-5 rounded-full font-bold text-lg shadow-2xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-3">
              Next
              <ArrowRight size={20} />
            </button>
            <button onClick={onNext} className="bg-surface-container border border-outline-variant/20 text-on-surface px-12 py-5 rounded-full font-bold text-lg hover:bg-surface-container-highest active:scale-95 transition-all duration-300">
              Skip
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <main className="bg-surface-container-lowest text-on-surface font-body min-h-screen flex flex-col overflow-hidden">
      <div className="relative h-[353px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container-lowest z-10"></div>
        <img 
          src="https://picsum.photos/seed/cityscape/1920/1080" 
          className="w-full h-full object-cover grayscale opacity-40 scale-110"
          alt="Cityscape"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6 text-center">
          <h1 className="font-headline text-primary font-black tracking-[0.2em] text-4xl sm:text-5xl uppercase mb-2">
            STREETLIFT
          </h1>
          <p className="font-label text-on-surface-variant text-[10px] uppercase tracking-[0.3em] font-bold">
            The Nocturnal Navigator
          </p>
        </div>
      </div>

      <div className="flex-grow flex flex-col items-center px-6 -mt-12 relative z-30">
        <div className="w-full max-w-md bg-surface-container-low rounded-xl p-8 shadow-2xl">
          <div className="mb-10 text-center">
            <h2 className="font-headline text-2xl font-bold text-on-surface mb-2">Welcome Back</h2>
            <p className="text-on-surface-variant font-body text-sm leading-relaxed">
              Enter your phone number to continue your journey through the night.
            </p>
          </div>

          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="relative group">
              <label className="block font-label text-[10px] uppercase tracking-widest text-primary mb-3 font-bold">
                Phone Number
              </label>
              <div className="flex items-center gap-4 bg-surface-container-high rounded-t-lg p-4 border-b-2 border-transparent focus-within:border-primary transition-all">
                <div className="flex items-center gap-2 pr-4 border-r border-outline-variant/20">
                  <span className="text-on-surface-variant text-sm">+1</span>
                  <ChevronRight size={14} className="rotate-90" />
                </div>
                <input 
                  className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-outline-variant/50 text-lg font-body tracking-widest" 
                  placeholder="555 000 1234" 
                  type="tel" 
                />
              </div>
            </div>

            <button className="w-full metallic-glow text-on-primary font-headline font-extrabold py-4 px-6 rounded-full shadow-lg active:scale-95 transition-all duration-200 uppercase tracking-widest text-sm flex items-center justify-center gap-2 group">
              Send OTP
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] flex-grow bg-outline-variant/10"></div>
              <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline-variant">Or continue with</span>
              <div className="h-[1px] flex-grow bg-outline-variant/10"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-surface-container rounded-full py-3 px-6 flex items-center justify-center gap-3 hover:bg-surface-bright transition-colors border border-outline-variant/5">
                <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" referrerPolicy="no-referrer" />
                <span className="text-sm font-medium">Google</span>
              </button>
              <button className="bg-surface-container rounded-full py-3 px-6 flex items-center justify-center gap-3 hover:bg-surface-bright transition-colors border border-outline-variant/5">
                <User size={20} />
                <span className="text-sm font-medium">Apple</span>
              </button>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-on-surface-variant font-body leading-relaxed">
              By continuing, you agree to StreetLift's <br />
              <span className="text-primary hover:underline cursor-pointer">Terms of Service</span> & <span className="text-primary hover:underline cursor-pointer">Privacy Policy</span>
            </p>
          </div>
        </div>

        <div className="mt-8 mb-12 text-center">
          <p className="font-body text-sm text-on-surface-variant">
            New to the city? 
            <span className="text-primary font-bold ml-1 hover:underline cursor-pointer">Create an account</span>
          </p>
        </div>
      </div>
    </main>
  );
};

const MapScreen = ({ onNavigate, onBook, isPlanning, setIsPlanning, destination, setDestination, pickup, setPickup }: { 
  onNavigate: (s: Screen) => void, 
  onBook: () => void,
  isPlanning: boolean,
  setIsPlanning: (b: boolean) => void,
  destination: string,
  setDestination: (s: string) => void,
  pickup: string,
  setPickup: (s: string) => void
}) => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header title="STREETLIFT" onMenuClick={() => onNavigate('menu')} />
      
      <main className="relative flex-1 overflow-hidden">
        <div className="absolute inset-0 bg-surface-container-lowest">
          <img 
            src="https://picsum.photos/seed/map/1920/1080" 
            className="w-full h-full object-cover opacity-60 grayscale"
            alt="Map"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/90 via-transparent to-surface pointer-events-none"></div>
        </div>

        {/* User Location */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,183,123,0.4)] animate-pulse">
            <div className="w-3 h-3 bg-on-primary rounded-full"></div>
          </div>
        </div>

        {/* Bus Markers */}
        <div className="absolute top-[30%] left-[70%] flex flex-col items-center group cursor-pointer" onClick={onBook}>
          <div className="bg-gradient-to-tr from-primary to-primary-container p-2 rounded-full shadow-[0_0_15px_rgba(255,183,123,0.4)] transition-transform group-hover:scale-125">
            <Bus className="text-on-primary" size={20} />
          </div>
          <span className="mt-2 px-2 py-0.5 bg-surface-container-high rounded-full text-[9px] font-bold text-primary tracking-widest uppercase">L-42 IN 3m</span>
        </div>

        <div className="absolute top-[40%] left-[30%] group cursor-pointer" onClick={onBook}>
          <div className="bg-secondary-container/90 backdrop-blur-md p-2 rounded-xl flex items-center gap-2 shadow-[0_0_15px_rgba(148,211,193,0.3)] border border-secondary/20 transition-transform group-hover:scale-110">
            <Bus className="text-secondary" size={14} />
            <span className="text-[10px] font-bold uppercase tracking-tighter text-on-secondary">86th St & 2nd Ave</span>
          </div>
        </div>

        {/* Floating Actions */}
        <div className="absolute top-6 right-6 flex flex-col gap-4">
          <button className="w-12 h-12 bg-surface-container/80 backdrop-blur-lg rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-all shadow-xl">
            <Layers size={20} />
          </button>
          <button className="w-12 h-12 bg-surface-container/80 backdrop-blur-lg rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-all shadow-xl">
            <LocateFixed size={20} />
          </button>
        </div>

        {/* Trip Planning Overlay is now in App.tsx */}

        {/* Bottom Sheet */}
        <div className={`absolute bottom-0 left-0 w-full px-6 pb-28 pt-8 bg-gradient-to-t from-surface via-surface/95 to-transparent transition-opacity duration-300 ${isPlanning ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <div className="max-w-xl mx-auto space-y-6">
            <div className="relative group" onClick={() => setIsPlanning(true)}>
              <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                <Search className="text-primary" size={20} />
              </div>
              <input 
                readOnly
                className="w-full bg-surface-container-high border-none rounded-full py-5 pl-16 pr-8 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary/20 transition-all font-headline font-semibold text-lg shadow-2xl cursor-pointer" 
                placeholder="Where are you going?" 
                type="text" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-5 rounded-lg flex items-center gap-4 hover:bg-surface-container transition-all cursor-pointer group" onClick={() => { setDestination('242 Lexington Ave'); setIsPlanning(true); }}>
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Home size={20} className="text-secondary" fill="currentColor" />
                </div>
                <div>
                  <p className="font-headline font-bold text-on-surface">Home</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">242 Lexington Ave</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-5 rounded-lg flex items-center gap-4 hover:bg-surface-container transition-all cursor-pointer group" onClick={() => { setDestination('Techno Plaza II'); setIsPlanning(true); }}>
                <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Bus size={20} className="text-primary" fill="currentColor" />
                </div>
                <div>
                  <p className="font-headline font-bold text-on-surface">Office</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Techno Plaza II</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsPlanning(true)}
          className={`fixed bottom-32 right-6 w-16 h-16 bg-gradient-to-tr from-primary to-primary-container rounded-full shadow-2xl flex items-center justify-center text-on-primary active:scale-90 transition-all z-40 ${isPlanning ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        >
          <Plus size={32} />
        </button>
      </main>
      
      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  );
};

const HistoryScreen = ({ onNavigate, onPlusClick }: { onNavigate: (s: Screen) => void, onPlusClick: () => void }) => {
  const trips = [
    { id: 1, from: 'Lekki Phase 1', to: 'Victoria Island', date: 'Oct 24, 2023 • 08:45 AM', fare: '₦4,200.00', vehicle: 'Black S-Class', img: 'https://picsum.photos/seed/road1/400/300' },
    { id: 2, from: 'Ikoyi Club 1938', to: 'Ajah Central', date: 'Oct 22, 2023 • 09:15 PM', fare: '₦12,500.00', vehicle: 'G-Wagon 63', img: 'https://picsum.photos/seed/road2/400/300' },
    { id: 3, from: 'Murtala Muhammed Intl', to: 'Ikeja GRA', date: 'Oct 19, 2023 • 02:30 PM', fare: '₦8,800.00', vehicle: 'Executive SUV', img: 'https://picsum.photos/seed/road3/400/300' },
  ];

  return (
    <div className="min-h-screen pb-32 relative">
      <Header title="STREETLIFT" onMenuClick={() => onNavigate('menu')} />
      <main className="max-w-4xl mx-auto px-6 pt-8">
        <section className="mb-12">
          <h2 className="font-headline font-extrabold text-4xl mb-6 tracking-tight text-on-surface">
            Your Journey <span className="text-primary italic">History</span>
          </h2>
          <div className="relative mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="text-outline" size={20} />
            </div>
            <input 
              className="w-full bg-surface-container-high border-none rounded-t-lg pt-4 pb-3 pl-12 pr-4 text-on-surface focus:ring-0 focus:outline-none placeholder:text-outline-variant border-b-2 border-transparent focus:border-primary transition-all" 
              placeholder="Search routes or destinations..." 
              type="text" 
            />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            <button className="metallic-glow text-on-primary px-8 py-3 rounded-full font-label font-bold text-xs uppercase tracking-widest whitespace-nowrap shadow-lg">All</button>
            <button className="bg-surface-container-low text-on-surface hover:bg-surface-container-highest px-8 py-3 rounded-full font-label font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-colors">Recent</button>
            <button className="bg-surface-container-low text-on-surface hover:bg-surface-container-highest px-8 py-3 rounded-full font-label font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-colors">Last Month</button>
          </div>
        </section>

        <div className="space-y-8">
          {trips.map((trip) => (
            <div key={trip.id} className="group relative overflow-hidden bg-surface-container rounded-lg p-6 flex flex-col md:flex-row gap-6 hover:bg-surface-bright transition-all duration-300">
              <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden shrink-0 bg-surface-container-low">
                <img src={trip.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Trip" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2 text-secondary font-label font-bold text-[10px] uppercase tracking-[0.2em]">
                    <CheckCircle size={14} fill="currentColor" />
                    Completed
                  </div>
                  <div className="text-on-surface-variant font-label text-xs uppercase tracking-widest">{trip.date}</div>
                </div>
                <h3 className="font-headline font-bold text-2xl mb-4 text-primary">
                  {trip.from} <span className="text-on-surface/40 mx-2 text-xl">→</span> {trip.to}
                </h3>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-outline-variant/15">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase text-outline tracking-tighter">Fare Paid</span>
                      <span className="font-label font-bold text-lg text-on-surface">{trip.fare}</span>
                    </div>
                    <div className="flex flex-col border-l border-outline-variant/30 pl-4">
                      <span className="text-[10px] uppercase text-outline tracking-tighter">Vehicle</span>
                      <span className="font-label font-bold text-on-surface">{trip.vehicle}</span>
                    </div>
                  </div>
                  <button className="bg-surface-container-highest text-on-surface-variant p-2 rounded-full hover:text-primary transition-colors active:scale-90">
                    <ReceiptText size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="text-outline hover:text-primary font-label font-bold text-xs uppercase tracking-[0.3em] transition-colors py-4 px-8 border border-outline-variant/20 rounded-full">
            Explore Older Journeys
          </button>
        </div>
      </main>

      <button 
        onClick={onPlusClick}
        className="fixed bottom-32 right-6 w-16 h-16 bg-gradient-to-tr from-primary to-primary-container rounded-full shadow-2xl flex items-center justify-center text-on-primary active:scale-90 transition-transform z-40"
      >
        <Plus size={32} />
      </button>

      <BottomNav active="history" onNavigate={onNavigate} />
    </div>
  );
};

const WalletScreen = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => {
  const activities = [
    { id: 1, title: 'Trip Fare', date: 'May 24 • Downtown Express', amount: '-$24.50', status: 'Success', icon: Route, color: 'text-primary' },
    { id: 2, title: 'Wallet Top-up', date: 'May 22 • Visa **** 4242', amount: '+$200.00', status: 'Success', icon: Banknote, color: 'text-secondary' },
    { id: 3, title: 'Cancellation Fee', date: 'May 20 • West Side', amount: '-$5.00', status: 'Failed', icon: AlertTriangle, color: 'text-error' },
    { id: 4, title: 'Night Rider Premium', date: 'May 19 • Airport Terminal 3', amount: '-$82.10', status: 'Success', icon: Route, color: 'text-primary' },
  ];

  return (
    <div className="min-h-screen pb-32">
      <Header title="STREETLIFT" onMenuClick={() => onNavigate('menu')} />
      <main className="px-6 pt-8 max-w-2xl mx-auto space-y-10">
        <section className="space-y-4">
          <div className="metallic-glow rounded-lg p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
            <div className="flex justify-between items-start relative z-10">
              <div className="space-y-1">
                <p className="font-label text-[10px] uppercase tracking-widest font-bold text-on-primary/70">Current Balance</p>
                <h2 className="font-headline text-4xl font-extrabold text-on-primary tracking-tight">$1,284.50</h2>
              </div>
              <Wallet className="text-on-primary/40" size={48} />
            </div>
            <div className="mt-12 flex justify-between items-end relative z-10">
              <div className="space-y-1">
                <p className="font-label text-[10px] uppercase tracking-widest font-bold text-on-primary/50">Card Holder</p>
                <p className="font-headline font-bold text-on-primary tracking-wide">ALEX NAVIGATOR</p>
              </div>
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-on-primary/20 backdrop-blur-md flex items-center justify-center">
                  <Wifi className="text-on-primary" size={14} />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-4 bg-surface-container rounded-full hover:bg-surface-container-high transition-all active:scale-95 group">
              <PlusCircle className="text-primary group-hover:rotate-12 transition-transform" size={20} />
              <span className="font-headline font-bold text-on-surface text-sm">Add Funds</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-4 bg-surface-container rounded-full hover:bg-surface-container-high transition-all active:scale-95 group">
              <CreditCard className="text-secondary group-hover:scale-110 transition-transform" size={20} />
              <span className="font-headline font-bold text-on-surface text-sm">Manage Cards</span>
            </button>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-headline text-xl text-primary font-bold">Recent Activity</h3>
            <button className="text-xs font-label uppercase tracking-widest font-bold text-on-surface-variant hover:text-primary transition-colors">View All</button>
          </div>
          <div className="space-y-2">
            {activities.map((act) => {
              const Icon = act.icon;
              return (
                <div key={act.id} className="bg-surface-container-low p-5 rounded-lg flex items-center justify-between hover:bg-surface-container-high transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
                      <Icon className={act.color} size={24} />
                    </div>
                    <div>
                      <p className="font-headline font-bold text-on-surface">{act.title}</p>
                      <p className="text-xs text-on-surface-variant">{act.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-body font-bold ${act.amount.startsWith('+') ? 'text-secondary' : 'text-on-surface'}`}>{act.amount}</p>
                    <p className={`text-[10px] px-2 py-0.5 rounded-full inline-block ${act.status === 'Success' ? 'text-on-secondary-container bg-secondary-container' : 'text-on-error-container bg-error-container'}`}>
                      {act.status}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-surface-container-lowest rounded-lg p-6 border border-outline-variant/15 flex items-center gap-6">
          <div className="flex-1 space-y-2">
            <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">Premium Offer</span>
            <h4 className="font-headline font-bold text-lg leading-tight">Get 5% back on all night trips</h4>
            <p className="text-sm text-on-surface-variant">Top up $100 or more to unlock Night Rider rewards.</p>
            <button className="text-primary text-sm font-bold pt-2 flex items-center gap-1 hover:gap-2 transition-all">
              Learn more <ArrowRight size={12} />
            </button>
          </div>
          <div className="w-24 h-24 bg-surface-container rounded-2xl flex items-center justify-center shrink-0">
            <Star className="text-primary" size={48} fill="currentColor" />
          </div>
        </section>
      </main>
      <BottomNav active="wallet" onNavigate={onNavigate} />
    </div>
  );
};

const ProfileScreen = ({ onNavigate, isDarkMode, toggleTheme }: { onNavigate: (s: Screen) => void, isDarkMode: boolean, toggleTheme: () => void }) => {
  const menuItems = [
    { id: 'personal', label: 'Personal Information', icon: User },
    { id: 'payment', label: 'Payment Methods', icon: Wallet, badge: 'Active' },
    { id: 'notifications', label: 'Notification Settings', icon: Bell },
    { id: 'help', label: 'Help & Support', icon: Compass },
  ];

  return (
    <div className="min-h-screen pb-32">
      <Header title="STREETLIFT" onMenuClick={() => onNavigate('menu')} />
      <main className="pb-32 pt-6 px-6 max-w-2xl mx-auto">
        <section className="mb-10 text-center">
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 rounded-full overflow-hidden mx-auto ring-4 ring-primary/10 ring-offset-4 ring-offset-surface">
              <img 
                src="https://picsum.photos/seed/alex/300/300" 
                alt="Alex" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 metallic-glow px-4 py-1 rounded-full shadow-lg">
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-primary flex items-center gap-1">
                <Star size={12} fill="currentColor" />
                Gold Tier
              </span>
            </div>
          </div>
          <h2 className="text-3xl font-headline font-extrabold tracking-tight text-primary mb-1">Alex Navigator</h2>
          <p className="text-on-surface-variant font-label text-sm uppercase tracking-[0.1em] opacity-70">alex.navigator@streetlight.luxury</p>
        </section>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-surface-container-low p-6 rounded-lg text-center flex flex-col items-center justify-center">
            <span className="text-primary font-headline text-2xl font-bold">142</span>
            <span className="text-on-surface-variant text-[10px] uppercase tracking-widest font-bold">Total Rides</span>
          </div>
          <div className="bg-surface-container-low p-6 rounded-lg text-center flex flex-col items-center justify-center">
            <span className="text-secondary font-headline text-2xl font-bold">4.95</span>
            <span className="text-on-surface-variant text-[10px] uppercase tracking-widest font-bold">Rider Rating</span>
          </div>
        </div>

        <div className="space-y-4">
          <button 
            onClick={toggleTheme}
            className="w-full group flex items-center justify-between p-5 bg-surface-container rounded-lg hover:bg-surface-bright transition-all active:scale-[0.98] duration-150"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </div>
              <span className="font-headline font-bold text-on-surface">
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </span>
            </div>
            <div className={`w-12 h-6 rounded-full p-1 relative transition-colors ${isDarkMode ? 'bg-primary/20' : 'bg-surface-container-highest'}`}>
              <div className={`w-4 h-4 rounded-full bg-primary transition-all duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </div>
          </button>

          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} className="w-full group flex items-center justify-between p-5 bg-surface-container rounded-lg hover:bg-surface-bright transition-all active:scale-[0.98] duration-150">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                    <Icon size={20} />
                  </div>
                  <span className="font-headline font-bold text-on-surface">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span className="text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">{item.badge}</span>
                  )}
                  <ChevronRight size={20} className="text-outline-variant group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
          
          <button onClick={() => onNavigate('login')} className="w-full group flex items-center justify-between p-5 bg-surface-container-lowest border border-error/10 rounded-lg hover:bg-error/5 transition-all active:scale-[0.98] duration-150 mt-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center text-error">
                <LogOut size={20} />
              </div>
              <span className="font-headline font-bold text-error">Logout</span>
            </div>
          </button>
        </div>

        <div className="mt-12 p-6 rounded-lg metallic-glow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12 blur-3xl"></div>
          <h3 className="text-on-primary font-headline text-lg font-black uppercase tracking-tight mb-2">Upgrade to Platinum</h3>
          <p className="text-on-primary/80 text-sm font-label mb-6 leading-relaxed">Enjoy zero wait times, priority booking, and curated in-cabin scents for every journey.</p>
          <button className="bg-on-primary text-primary px-8 py-3 rounded-full font-headline font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-transform active:scale-95">Explore Benefits</button>
        </div>
      </main>
      <BottomNav active="profile" onNavigate={onNavigate} />
    </div>
  );
};

const PassengerMenuScreen = ({ onNavigate, booking }: { onNavigate: (s: Screen) => void, booking: Booking | null }) => {
  const menuItems = [
    { id: 'history', label: 'My Bookings', icon: Route, screen: 'history' },
    { id: 'wallet', label: 'Wallet & Payments', icon: Banknote, screen: 'wallet' },
    { id: 'profile', label: 'Account Settings', icon: UserCircle, screen: 'profile' },
    { id: 'help', label: 'Help & Support', icon: Compass, screen: 'profile' },
  ];

  return (
    <div className="min-h-screen pb-12 bg-surface">
      <header className="px-6 py-8 flex justify-between items-start">
        <div className="space-y-1">
          <h2 className="text-3xl font-black font-headline text-primary tracking-tighter">STREETLIFT</h2>
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-on-surface-variant opacity-60">Passenger Hub</p>
        </div>
        <button onClick={() => onNavigate('home')} className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface active:scale-90 transition-transform">
          <Plus className="rotate-45" size={24} />
        </button>
      </header>

      <main className="px-6 space-y-8 max-w-2xl mx-auto">
        {/* Passenger Profile Card */}
        <section className="bg-surface-container-low rounded-2xl p-6 flex items-center gap-6 border border-outline-variant/10">
          <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-primary/20">
            <img src="https://picsum.photos/seed/alex/200/200" alt="Alex" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold font-headline text-on-surface">Alex Navigator</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Gold Member</span>
              <div className="flex items-center gap-1 text-secondary">
                <Star size={10} fill="currentColor" />
                <span className="text-[10px] font-bold">4.95</span>
              </div>
            </div>
          </div>
        </section>

        {/* Current Booking / Seat Assignment */}
        <section className="space-y-4">
          <h4 className="font-label text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Active Journey</h4>
          {booking ? (
            <div className="metallic-glow rounded-2xl p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <BusFront size={80} />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">Assigned Seat</p>
                    <p className="text-5xl font-black font-headline text-on-primary tracking-tighter">{booking.seatNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">Bus ID</p>
                    <p className="text-xl font-bold font-headline text-on-primary">{booking.busId}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-on-primary/10 flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">Route</p>
                    <p className="font-bold text-on-primary">{booking.route}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">Departure</p>
                    <p className="font-bold text-on-primary">{booking.departureTime}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-surface-container-high/50 border-2 border-dashed border-outline-variant/20 rounded-2xl p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-surface-container mx-auto flex items-center justify-center text-outline-variant">
                <Bus size={24} />
              </div>
              <p className="text-sm text-on-surface-variant font-medium">No active booking found.<br/>Ready for your next trip?</p>
              <button onClick={() => onNavigate('home')} className="text-primary font-bold text-sm hover:underline">Book a Seat Now</button>
            </div>
          )}
        </section>

        {/* Wallet Quick View */}
        <section className="bg-surface-container-high rounded-2xl p-6 flex items-center justify-between group cursor-pointer hover:bg-surface-bright transition-all" onClick={() => onNavigate('wallet')}>
          <div className="space-y-1">
            <p className="font-label text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Wallet Balance</p>
            <p className="text-2xl font-black font-headline text-on-surface">$1,284.50</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <Wallet size={24} />
          </div>
        </section>

        {/* Menu Items */}
        <section className="grid grid-cols-1 gap-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button 
                key={item.id} 
                onClick={() => onNavigate(item.screen as Screen)}
                className="flex items-center justify-between p-5 bg-surface-container-low rounded-xl hover:bg-surface-container transition-all active:scale-[0.98]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                    <Icon size={20} />
                  </div>
                  <span className="font-headline font-bold text-on-surface">{item.label}</span>
                </div>
                <ChevronRight size={20} className="text-outline-variant" />
              </button>
            );
          })}
        </section>

        <button onClick={() => onNavigate('login')} className="w-full flex items-center gap-4 p-5 text-error font-bold hover:bg-error/5 rounded-xl transition-all">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </main>
    </div>
  );
};

const BookingConfirmationScreen = ({ booking, onDone }: { booking: Booking, onDone: () => void }) => {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6 text-center">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-8"
      >
        <CheckCircle size={48} fill="currentColor" />
      </motion.div>
      
      <h2 className="text-4xl font-black font-headline text-on-surface mb-2">SEAT ASSIGNED</h2>
      <p className="text-on-surface-variant mb-12">Your luxury transit is confirmed.</p>
      
      <div className="w-full max-w-sm metallic-glow rounded-3xl p-8 shadow-2xl space-y-8 text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10">
          <BusFront size={120} />
        </div>
        
        <div className="relative z-10">
          <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">Your Seat</p>
          <p className="text-7xl font-black font-headline text-on-primary tracking-tighter">{booking.seatNumber}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-6 relative z-10">
          <div>
            <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">Bus ID</p>
            <p className="font-bold text-on-primary">{booking.busId}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">Route</p>
            <p className="font-bold text-on-primary">{booking.route}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">From</p>
            <p className="font-bold text-on-primary">{booking.from}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">To</p>
            <p className="font-bold text-on-primary">{booking.to}</p>
          </div>
        </div>
        
        <div className="pt-6 border-t border-on-primary/10 relative z-10">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[10px] font-bold text-on-primary/60 uppercase tracking-widest mb-1">Departure</p>
              <p className="text-xl font-bold text-on-primary">{booking.departureTime}</p>
            </div>
            <div className="w-12 h-12 bg-on-primary/20 rounded-xl flex items-center justify-center">
              <Wifi className="text-on-primary" size={24} />
            </div>
          </div>
        </div>
      </div>
      
      <button 
        onClick={onDone}
        className="mt-12 w-full max-w-sm py-5 bg-surface-container-high rounded-full font-headline font-bold text-on-surface hover:bg-surface-container-highest transition-all active:scale-95"
      >
        View on Map
      </button>
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [booking, setBooking] = useState<Booking | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isPlanning, setIsPlanning] = useState(false);
  const [pickup, setPickup] = useState('Current Location');
  const [destination, setDestination] = useState('');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleBook = () => {
    const newBooking: Booking = {
      busId: 'SL-420',
      route: 'Midtown Express',
      seatNumber: '12A',
      departureTime: '21:45',
      from: pickup || 'Current Location',
      to: destination || '242 Lexington Ave'
    };
    setBooking(newBooking);
    setScreen('booking_confirmation');
  };

  return (
    <div className="min-h-screen font-body selection:bg-primary/30">
      <div className="bg-surface text-on-surface min-h-screen transition-colors duration-300">
        <AnimatePresence mode="wait">
          {screen === 'splash' && (
            <motion.div key="splash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <SplashScreen onComplete={() => setScreen('onboarding')} />
            </motion.div>
          )}
          {screen === 'onboarding' && (
            <motion.div key="onboarding" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}>
              <OnboardingScreen onNext={() => setScreen('login')} />
            </motion.div>
          )}
          {screen === 'login' && (
            <motion.div key="login" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <LoginScreen onLogin={() => setScreen('home')} />
            </motion.div>
          )}
          {screen === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <MapScreen 
                onNavigate={setScreen} 
                onBook={handleBook}
                isPlanning={isPlanning}
                setIsPlanning={setIsPlanning}
                destination={destination}
                setDestination={setDestination}
                pickup={pickup}
                setPickup={setPickup}
              />
            </motion.div>
          )}
          {screen === 'history' && (
            <motion.div key="history" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <HistoryScreen onNavigate={setScreen} onPlusClick={() => setIsPlanning(true)} />
            </motion.div>
          )}
          {screen === 'wallet' && (
            <motion.div key="wallet" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }}>
              <WalletScreen onNavigate={setScreen} />
            </motion.div>
          )}
          {screen === 'profile' && (
            <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <ProfileScreen onNavigate={setScreen} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
            </motion.div>
          )}
          {screen === 'menu' && (
            <motion.div key="menu" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'tween', duration: 0.3 }}>
              <PassengerMenuScreen onNavigate={setScreen} booking={booking} />
            </motion.div>
          )}
          {screen === 'booking_confirmation' && (
            <motion.div key="booking_confirmation" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>
              {booking && <BookingConfirmationScreen booking={booking} onDone={() => setScreen('home')} />}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Trip Planning Overlay */}
        <AnimatePresence>
          {isPlanning && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed inset-0 z-[100] bg-surface/40 backdrop-blur-md p-6 flex flex-col"
            >
              <div className="max-w-xl w-full mx-auto space-y-8 pt-12">
                <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-black font-headline text-primary tracking-tighter">PLAN TRIP</h2>
                  <button 
                    onClick={() => setIsPlanning(false)}
                    className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface active:scale-90 transition-transform"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="bg-surface-container-low rounded-3xl p-6 shadow-2xl border border-outline-variant/10 space-y-6 relative">
                  <div className="absolute left-10 top-[4.5rem] bottom-[4.5rem] w-[2px] bg-gradient-to-b from-primary via-primary/20 to-secondary"></div>
                  
                  <div className="space-y-2 relative z-10">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-12">Pickup Location</label>
                    <div className="flex items-center gap-4 bg-surface-container-high rounded-2xl p-4">
                      <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      </div>
                      <input 
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-headline font-bold" 
                        placeholder="Enter pickup point"
                      />
                    </div>
                  </div>

                  <div className="flex justify-center -my-3 relative z-20">
                    <button 
                      onClick={() => {
                        const temp = pickup;
                        setPickup(destination);
                        setDestination(temp);
                      }}
                      className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center text-primary shadow-lg active:rotate-180 transition-transform duration-500"
                    >
                      <ArrowUpDown size={18} />
                    </button>
                  </div>

                  <div className="space-y-2 relative z-10">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-12">Destination</label>
                    <div className="flex items-center gap-4 bg-surface-container-high rounded-2xl p-4">
                      <MapPin className="text-secondary shrink-0" size={20} />
                      <input 
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-headline font-bold" 
                        placeholder="Where to?"
                        autoFocus
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Suggested Routes</p>
                  <div className="grid grid-cols-1 gap-3">
                    <button 
                      onClick={() => { setDestination('242 Lexington Ave'); handleBook(); setIsPlanning(false); }}
                      className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl hover:bg-surface-bright transition-all border border-outline-variant/5 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                          <Home size={20} fill="currentColor" />
                        </div>
                        <div className="text-left">
                          <p className="font-headline font-bold text-on-surface">Home</p>
                          <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">242 Lexington Ave</p>
                        </div>
                      </div>
                      <span className="text-primary font-bold text-sm">$18.50</span>
                    </button>
                    <button 
                      onClick={() => { setDestination('Techno Plaza II'); handleBook(); setIsPlanning(false); }}
                      className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl hover:bg-surface-bright transition-all border border-outline-variant/5 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          <Bus size={20} fill="currentColor" />
                        </div>
                        <div className="text-left">
                          <p className="font-headline font-bold text-on-surface">Office</p>
                          <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Techno Plaza II</p>
                        </div>
                      </div>
                      <span className="text-primary font-bold text-sm">$22.00</span>
                    </button>
                  </div>
                </div>

                <button 
                  disabled={!destination}
                  onClick={() => { handleBook(); setIsPlanning(false); }}
                  className={`w-full py-5 rounded-full font-headline font-black uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-95 ${
                    destination ? 'metallic-glow text-on-primary' : 'bg-surface-container-highest text-on-surface-variant opacity-50 cursor-not-allowed'
                  }`}
                >
                  Confirm Journey
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
