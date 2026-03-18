import React, { useState, useEffect, useCallback } from 'react';
import { 
  BrainCircuit, 
  Target, 
  Activity, 
  Home, 
  Play, 
  RefreshCcw, 
  CheckCircle2, 
  XCircle,
  AlertCircle,
  Trophy,
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';

// --- MAIN APPLICATION COMPONENT ---
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'cognifit': return <MemoryGame />;
      case 'jobtestprep': return <BalloonGame />;
      case 'assessmentday': return <SituationalJudgment />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-300/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-300/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[20%] h-[30%] bg-rose-200/20 rounded-full blur-[80px] pointer-events-none" />

      {/* Sleek Glassmorphism Navigation Bar */}
      <nav className="bg-white/70 backdrop-blur-md border-b border-white/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-900 to-purple-800">
                TalentPrep Pro
              </span>
            </div>
            <div className="hidden md:flex space-x-2 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50">
              <NavButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<Home size={16} />} label="Home" />
              <NavButton active={activeTab === 'cognifit'} onClick={() => setActiveTab('cognifit')} icon={<BrainCircuit size={16} />} label="Memory Matrix" />
              <NavButton active={activeTab === 'jobtestprep'} onClick={() => setActiveTab('jobtestprep')} icon={<Target size={16} />} label="Risk Analysis" />
              <NavButton active={activeTab === 'assessmentday'} onClick={() => setActiveTab('assessmentday')} icon={<CheckCircle2 size={16} />} label="SJT Quiz" />
            </div>
            {/* Mobile Menu */}
            <div className="md:hidden flex space-x-2">
              <select 
                className="bg-indigo-50 text-indigo-900 font-semibold border-none rounded-xl p-2.5 text-sm shadow-inner outline-none ring-2 ring-indigo-500/20"
                value={activeTab}
                onChange={(e) => setActiveTab(e.target.value)}
              >
                <option value="dashboard">Dashboard</option>
                <option value="cognifit">Memory Game</option>
                <option value="jobtestprep">Risk Game</option>
                <option value="assessmentday">SJT Quiz</option>
              </select>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        {renderContent()}
      </main>
    </div>
  );
}

// --- SUBCOMPONENTS ---

const NavButton = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 font-semibold text-sm ${
      active 
        ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60 scale-105' 
        : 'text-slate-500 hover:text-indigo-600 hover:bg-white/50'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

// 1. DASHBOARD
const Dashboard = ({ setActiveTab }) => {
  return (
    <div className="space-y-10 animate-fade-in">
      <div className="text-center pt-8 pb-4">
        <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6 shadow-sm">
          <Sparkles size={16} className="text-indigo-500" />
          <span>Level up your corporate skills</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
          Master the <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">Gamified Assessment</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
          Train your cognitive flexibility, calculated risk appetite, and workplace judgment to ace your next FMCG internship application.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <ModuleCard 
          title="Memory Matrix"
          provider="Cognitive Training"
          description="Test your spatial memory and rapid recall. Memorize the pattern of illuminated tiles under pressure."
          icon={<BrainCircuit className="h-8 w-8 text-white" />}
          onClick={() => setActiveTab('cognifit')}
          gradient="from-blue-500 to-cyan-400"
          shadowColor="shadow-blue-500/20"
        />
        <ModuleCard 
          title="Balloon Analogue Risk"
          provider="Strategy & Risk"
          description="Pump the balloon to earn points, but bank them before it pops! Tests your calculated risk vs. reward balance."
          icon={<Target className="h-8 w-8 text-white" />}
          onClick={() => setActiveTab('jobtestprep')}
          gradient="from-rose-500 to-pink-500"
          shadowColor="shadow-rose-500/20"
        />
        <ModuleCard 
          title="Situational Judgment"
          provider="Workplace Ethics"
          description="15+ real-world FMCG scenarios. Navigate supply chain delays, team conflicts, and ethical dilemmas."
          icon={<CheckCircle2 className="h-8 w-8 text-white" />}
          onClick={() => setActiveTab('assessmentday')}
          gradient="from-emerald-500 to-teal-400"
          shadowColor="shadow-emerald-500/20"
        />
      </div>

      <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 border border-white/80 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
        <div className="bg-amber-100 p-4 rounded-2xl flex-shrink-0">
          <Zap className="h-8 w-8 text-amber-500" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Pro-Tips for Nestlé & FMCG</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-600 font-medium">
            <li className="flex items-center space-x-2"><ChevronRight size={16} className="text-indigo-400"/> <span><strong>Consistency:</strong> AI measures erratic strategy changes.</span></li>
            <li className="flex items-center space-x-2"><ChevronRight size={16} className="text-indigo-400"/> <span><strong>Calculated Risk:</strong> Don't play too safe, but don't be reckless.</span></li>
            <li className="flex items-center space-x-2"><ChevronRight size={16} className="text-indigo-400"/> <span><strong>Consumer First:</strong> Always prioritize quality and safety.</span></li>
            <li className="flex items-center space-x-2"><ChevronRight size={16} className="text-indigo-400"/> <span><strong>Collaboration:</strong> Fix team issues before escalating.</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const ModuleCard = ({ title, provider, description, icon, onClick, gradient, shadowColor }) => (
  <div 
    onClick={onClick}
    className={`bg-white/80 backdrop-blur-sm rounded-3xl border border-white shadow-xl ${shadowColor} p-8 cursor-pointer transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full group`}
  >
    <div className={`mb-6 inline-flex p-4 rounded-2xl shadow-lg bg-gradient-to-br ${gradient} group-hover:scale-110 transition-transform duration-300`}>
      {icon}
    </div>
    <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">{provider}</div>
    <h3 className="text-2xl font-bold text-slate-800 mb-3">{title}</h3>
    <p className="text-slate-500 flex-grow font-medium leading-relaxed">{description}</p>
    <div className="mt-8 flex items-center font-bold text-indigo-600 group-hover:text-indigo-700 transition-colors">
      Start Module <Play className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
    </div>
  </div>
);

// 2. COGNIFIT STYLE: MEMORY GAME
const MemoryGame = () => {
  const [gameState, setGameState] = useState('idle'); 
  const [level, setLevel] = useState(1);
  const [gridSize, setGridSize] = useState(3);
  const [activeTiles, setActiveTiles] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const [score, setScore] = useState(0);

  const startLevel = useCallback((currentLevel) => {
    setUserSequence([]);
    setGameState('showing');
    
    const newGridSize = Math.min(3 + Math.floor((currentLevel - 1) / 3), 5);
    setGridSize(newGridSize);

    const numTiles = Math.min(3 + Math.floor(currentLevel / 2), Math.floor((newGridSize * newGridSize) * 0.6));
    
    const newActiveTiles = [];
    while (newActiveTiles.length < numTiles) {
      const randomTile = Math.floor(Math.random() * (newGridSize * newGridSize));
      if (!newActiveTiles.includes(randomTile)) {
        newActiveTiles.push(randomTile);
      }
    }
    setActiveTiles(newActiveTiles);

    setTimeout(() => {
      setGameState('playing');
    }, 1500 + (numTiles * 200)); 
  }, []);

  const startGame = () => {
    setLevel(1);
    setScore(0);
    startLevel(1);
  };

  const handleTileClick = (index) => {
    if (gameState !== 'playing') return;

    if (activeTiles.includes(index)) {
      if (!userSequence.includes(index)) {
        const newSequence = [...userSequence, index];
        setUserSequence(newSequence);
        
        if (newSequence.length === activeTiles.length) {
          setGameState('success');
          setScore(s => s + (level * 100));
          setTimeout(() => {
            setLevel(l => l + 1);
            startLevel(level + 1);
          }, 1000);
        }
      }
    } else {
      setGameState('gameover');
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-blue-900/10 border border-white p-8 max-w-2xl mx-auto text-center relative overflow-hidden">
      <div className="mb-8 flex justify-between items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
        <div className="flex items-center space-x-4">
          <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-3 rounded-xl shadow-md">
             <BrainCircuit className="h-6 w-6 text-white" />
          </div>
          <div className="text-left">
            <h2 className="text-2xl font-black text-slate-800">Memory Matrix</h2>
            <p className="text-sm font-medium text-slate-500">Memorize the glowing pattern.</p>
          </div>
        </div>
        <div className="text-right bg-white px-6 py-2 rounded-xl shadow-sm border border-slate-100">
          <div className="text-xs font-black text-slate-400 uppercase tracking-widest">Lvl {level}</div>
          <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">{score}</div>
        </div>
      </div>

      {gameState === 'idle' || gameState === 'gameover' ? (
        <div className="py-16 flex flex-col items-center">
          {gameState === 'gameover' && (
            <div className="mb-8 animate-bounce">
              <div className="bg-rose-100 p-4 rounded-full inline-block mb-4 shadow-inner">
                <XCircle className="h-12 w-12 text-rose-500" />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-2">Pattern Missed!</h3>
              <p className="text-slate-500 font-medium">You reached Level <strong className="text-slate-800">{level}</strong> with <strong className="text-slate-800">{score}</strong> points.</p>
            </div>
          )}
          <button 
            onClick={startGame}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 px-10 rounded-full shadow-xl shadow-blue-500/30 transition-all transform hover:-translate-y-1 flex items-center text-lg"
          >
            {gameState === 'idle' ? <><Play className="mr-2" /> Start Sequence</> : <><RefreshCcw className="mr-2" /> Try Again</>}
          </button>
        </div>
      ) : (
        <div className="flex justify-center my-12">
          <div 
            className="grid gap-3 p-4 bg-slate-100/50 rounded-3xl border border-slate-200 shadow-inner" 
            style={{ 
              gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
              width: `${(gridSize * 4.5) + 2}rem`
            }}
          >
            {Array.from({ length: gridSize * gridSize }).map((_, idx) => {
              const isActive = activeTiles.includes(idx);
              const isClicked = userSequence.includes(idx);
              
              let tileClass = "h-16 w-16 rounded-2xl cursor-pointer transition-all duration-300 transform ";
              
              if (gameState === 'showing') {
                tileClass += isActive 
                  ? "bg-gradient-to-br from-cyan-400 to-blue-500 border-none shadow-[0_0_20px_rgba(56,189,248,0.6)] scale-105" 
                  : "bg-white border-2 border-slate-200 shadow-sm";
              } else if (gameState === 'playing' || gameState === 'success') {
                tileClass += isClicked 
                  ? "bg-gradient-to-br from-emerald-400 to-teal-500 border-none shadow-[0_0_15px_rgba(52,211,153,0.5)] scale-95" 
                  : "bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-cyan-300 shadow-sm hover:shadow-md";
              }

              return (
                <div 
                  key={idx} 
                  className={tileClass}
                  onClick={() => handleTileClick(idx)}
                />
              );
            })}
          </div>
        </div>
      )}
      
      {gameState === 'success' && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-emerald-100 text-emerald-700 font-bold px-6 py-2 rounded-full animate-bounce shadow-sm">
          Perfect! Loading next sequence...
        </div>
      )}
    </div>
  );
};

// 3. JOBTESTPREP STYLE: BALLOON RISK GAME
const BalloonGame = () => {
  const [bankedScore, setBankedScore] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  const [pumpCount, setPumpCount] = useState(0);
  const [popThreshold, setPopThreshold] = useState(0);
  const [balloonState, setBalloonState] = useState('idle'); 
  const [balloonsLeft, setBalloonsLeft] = useState(10);
  const maxPumpsAllowable = 30; 

  const initBalloon = () => {
    if (balloonsLeft <= 0) {
      setBalloonState('finished');
      return;
    }
    setPumpCount(0);
    setCurrentScore(0);
    setPopThreshold(Math.floor(Math.random() * maxPumpsAllowable) + 1);
    setBalloonState('active');
  };

  const startGame = () => {
    setBankedScore(0);
    setBalloonsLeft(10);
    initBalloon();
  };

  const handlePump = () => {
    if (balloonState !== 'active') return;

    const newPumpCount = pumpCount + 1;
    
    if (newPumpCount >= popThreshold) {
      setBalloonState('popped');
      setTimeout(() => {
        setBalloonsLeft(b => b - 1);
        initBalloon();
      }, 1500);
    } else {
      setPumpCount(newPumpCount);
      setCurrentScore(s => s + 10); 
    }
  };

  const handleBank = () => {
    if (balloonState !== 'active' || currentScore === 0) return;
    setBalloonState('banked');
    setBankedScore(s => s + currentScore);
    setTimeout(() => {
      setBalloonsLeft(b => b - 1);
      initBalloon();
    }, 1200);
  };

  const baseSize = 80; 
  const growFactor = 8;
  const currentSize = baseSize + (pumpCount * growFactor);

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-rose-900/10 border border-white p-8 max-w-3xl mx-auto relative overflow-hidden">
       <div className="mb-8 flex justify-between items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
        <div className="flex items-center space-x-4">
          <div className="bg-gradient-to-br from-rose-500 to-pink-500 p-3 rounded-xl shadow-md">
            <Target className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Risk Analyser</h2>
            <p className="text-sm font-medium text-slate-500">Pump for rewards. Bank before it bursts.</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 text-center">
            <div className="text-xs font-black text-slate-400 uppercase tracking-widest">Balloons</div>
            <div className="text-xl font-black text-slate-700">{balloonState === 'finished' ? 0 : balloonsLeft}/10</div>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-emerald-100 text-center">
            <div className="text-xs font-black text-emerald-400 uppercase tracking-widest">Banked</div>
            <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">${bankedScore}</div>
          </div>
        </div>
      </div>

      {balloonState === 'idle' || balloonState === 'finished' ? (
        <div className="py-12 text-center">
          {balloonState === 'finished' ? (
             <div className="mb-10 animate-fade-in">
              <div className="bg-yellow-100 p-5 rounded-full inline-block mb-4 shadow-inner">
                <Trophy className="h-16 w-16 text-yellow-500" />
              </div>
              <h3 className="text-4xl font-black text-slate-800 mb-2">Assessment Complete</h3>
              <p className="text-xl text-slate-500 font-medium mt-2">Final Vault: <strong className="text-emerald-600 text-2xl">${bankedScore}</strong></p>
              
              <div className="mt-8 p-6 bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl inline-block text-left shadow-sm max-w-lg">
                <h4 className="font-bold text-indigo-900 mb-2 flex items-center"><BrainCircuit className="w-5 h-5 mr-2"/> Recruiter Insight</h4>
                <p className="text-sm text-indigo-700 font-medium leading-relaxed">
                  A score between <strong>$400-$700</strong> shows a balanced, calculated approach. Too low indicates extreme caution (missed opportunities), while too high suggests reckless decision-making that could risk company assets!
                </p>
              </div>
            </div>
          ) : (
             <div className="max-w-md mx-auto mb-10 text-left bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
               <h4 className="text-xl font-black text-slate-800 mb-4 flex items-center"><Target className="w-5 h-5 mr-2 text-rose-500"/> Objective</h4>
               <ul className="space-y-3 text-slate-600 font-medium">
                 <li className="flex items-start"><span className="text-rose-500 mr-2 font-bold">•</span> You have 10 balloons.</li>
                 <li className="flex items-start"><span className="text-rose-500 mr-2 font-bold">•</span> Click "Pump" to inflate and earn $10 potential.</li>
                 <li className="flex items-start"><span className="text-rose-500 mr-2 font-bold">•</span> Balloons pop at random sizes. If it pops, you lose that round's potential.</li>
                 <li className="flex items-start"><span className="text-rose-500 mr-2 font-bold">•</span> Click "Bank" to secure your potential winnings safely to the vault.</li>
               </ul>
             </div>
          )}
          <button 
            onClick={startGame}
            className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold py-4 px-10 rounded-full shadow-xl shadow-rose-500/30 transition-all transform hover:-translate-y-1 text-lg"
          >
            {balloonState === 'idle' ? 'Begin Evaluation' : 'Restart Simulation'}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-6">
          
          <div className="text-3xl font-black mb-8 h-10 tracking-tight">
            {balloonState === 'active' && <span className="text-slate-700">Potential: ${currentScore}</span>}
            {balloonState === 'banked' && <span className="text-emerald-500 animate-bounce block">+${currentScore} Secured!</span>}
            {balloonState === 'popped' && <span className="text-rose-500 animate-shake block">POP! Lost ${currentScore}</span>}
          </div>

          {/* Realistic Balloon Visual */}
          <div className="h-72 flex items-end justify-center mb-12 w-full relative">
            <div 
              className={`transition-all duration-100 relative z-10
                ${balloonState === 'active' ? 'shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.1)]' : ''}
                ${balloonState === 'banked' ? 'scale-0 opacity-0 duration-700 translate-y-[-100px]' : ''}
                ${balloonState === 'popped' ? 'scale-[1.5] opacity-0 duration-150' : ''}
              `}
              style={{
                width: `${balloonState === 'idle' ? 0 : currentSize}px`,
                height: `${balloonState === 'idle' ? 0 : currentSize * 1.15}px`,
                borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
                background: balloonState === 'active' || balloonState === 'idle' 
                  ? 'radial-gradient(circle at 35% 25%, #ffb6b6, #fb7185 40%, #e11d48 80%)' 
                  : 'transparent'
              }}
            >
              {/* Balloon Knot and String */}
              {(balloonState === 'active' || balloonState === 'idle') && (
                <>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-3 bg-rose-700" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
                  <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-0.5 h-16 bg-slate-300 opacity-70 wave-string"></div>
                </>
              )}
            </div>
            
            {balloonState === 'popped' && (
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="text-rose-500 animate-ping opacity-75">
                  <Sparkles size={80} />
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex space-x-6 w-full max-w-md">
            <button
              onClick={handlePump}
              disabled={balloonState !== 'active'}
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:from-slate-200 disabled:to-slate-300 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold py-5 px-6 rounded-2xl shadow-xl shadow-blue-500/20 transition-all text-lg transform active:scale-95"
            >
              Pump Balloon
            </button>
            <button
              onClick={handleBank}
              disabled={balloonState !== 'active' || currentScore === 0}
              className="flex-1 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 disabled:from-slate-200 disabled:to-slate-300 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold py-5 px-6 rounded-2xl shadow-xl shadow-emerald-500/20 transition-all text-lg transform active:scale-95"
            >
              Bank Points
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// 4. ASSESSMENTDAY STYLE: SITUATIONAL JUDGMENT TEST
// Huge FMCG Database: 15 comprehensive questions spanning multiple corporate domains.
const FULL_SJT_DATABASE = [
  // Supply Chain & Ops
  {
    id: 1,
    domain: "Supply Chain",
    scenario: "You are an intern. A major supplier informs you that a critical raw material delivery will be delayed by 48 hours, threatening to halt production. Your manager is in a 3-hour executive meeting. What is your FIRST action?",
    options: [
      { text: "Wait for your manager to finish the meeting so you can ask for instructions.", points: 0, feedback: "Too passive. In FMCG, time is money. You must act proactively." },
      { text: "Call the supplier immediately to negotiate a partial expedited shipment, then notify the factory floor.", points: 5, feedback: "Excellent! Shows initiative, problem-solving, and cross-functional communication." },
      { text: "Email the executive team to interrupt the meeting because production might stop.", points: 1, feedback: "An overreaction. Exhaust other operational options before escalating to executives." },
      { text: "Look for alternative local suppliers online and prepare a brief for your manager.", points: 3, feedback: "Good analytical thinking, but you failed to inform the factory floor of the immediate risk." }
    ]
  },
  {
    id: 2,
    domain: "Operations",
    scenario: "You notice a minor safety hazard on the factory floor (a small leak near a walkway). The production line is behind schedule to meet a major retailer's quota. What do you do?",
    options: [
      { text: "Ignore it for now to ensure the quota is met, then report it at the end of the shift.", points: 0, feedback: "Critical failure. Safety is ALWAYS the #1 priority at FMCG companies, regardless of quotas." },
      { text: "Tell a passing worker to clean it up while you return to your desk.", points: 2, feedback: "Delegating without ensuring the hazard is fully resolved or documented is irresponsible." },
      { text: "Immediately secure the area, halt nearby traffic, and inform the safety supervisor.", points: 5, feedback: "Perfect. Proactive safety management and correct escalation." },
      { text: "Take a photo and email it to maintenance, then continue your factory tour.", points: 3, feedback: "Good documentation, but failing to physically secure the hazard leaves risk." }
    ]
  },
  // Teamwork & Leadership
  {
    id: 3,
    domain: "Teamwork",
    scenario: "You are working on a marketing presentation with two other interns. One intern is struggling with data analysis, slowing the team down. The deadline is tomorrow.",
    options: [
      { text: "Do the data analysis yourself to ensure perfection and timely delivery.", points: 2, feedback: "Gets the job done, but doesn't demonstrate teamwork or help your colleague grow." },
      { text: "Complain to the program coordinator that the team is unbalanced.", points: 0, feedback: "Highly unprofessional and shows a lack of conflict resolution skills." },
      { text: "Sit down with the struggling intern, guide them through the analysis, and split the remaining work.", points: 5, feedback: "Perfect. Demonstrates leadership, collaboration, and a focus on collective success." },
      { text: "Submit your portion of the presentation and let the other intern handle their consequences.", points: 1, feedback: "Fails to recognize that corporate success is based on overall team delivery." }
    ]
  },
  {
    id: 4,
    domain: "Leadership",
    scenario: "You are leading a brainstorming session for a new youth-focused snack. One outspoken intern is dominating the conversation, while two others haven't spoken at all.",
    options: [
      { text: "Let the outspoken intern continue; at least ideas are being generated.", points: 1, feedback: "Fails to foster an inclusive environment or leverage diverse perspectives." },
      { text: "Directly tell the outspoken intern to stop talking so others can speak.", points: 2, feedback: "Effective but potentially abrasive. Could damage team morale." },
      { text: "Acknowledge the outspoken intern's idea, then specifically ask the quieter members for their thoughts on it.", points: 5, feedback: "Excellent facilitation. Validates contributions while actively drawing others in." },
      { text: "End the meeting early and ask everyone to email their ideas instead.", points: 0, feedback: "Avoids the challenge entirely and ruins the collaborative spirit of the meeting." }
    ]
  },
  // Data & Analytics
  {
    id: 5,
    domain: "Analytics",
    scenario: "While reviewing sales data for a snack brand, you notice sales spiked heavily in one specific rural region for only two days last week, then dropped to zero.",
    options: [
      { text: "Ignore it as a data glitch; focus on the broader national trends.", points: 0, feedback: "Poor analytical rigor. Anomalies often hide critical business insights or supply chain errors." },
      { text: "Highlight the anomaly in your report and ask the IT department to check for software bugs.", points: 2, feedback: "Okay, but shifts responsibility without investigating the business context." },
      { text: "Cross-reference dates with local events, marketing campaigns, or stock availability before reporting.", points: 5, feedback: "Strong analytical mindset! You are looking for the 'why' behind the data." },
      { text: "Immediately propose a new marketing campaign targeting that region based on the spike.", points: 1, feedback: "Jumping to conclusions without understanding the root cause." }
    ]
  },
  {
    id: 6,
    domain: "Data Strategy",
    scenario: "You receive two market research reports for a new beverage. Report A says consumers want low sugar. Report B says consumers prioritize bold, sweet flavors. How do you proceed?",
    options: [
      { text: "Choose the report that aligns best with your personal preference.", points: 0, feedback: "Confirmation bias. Data should drive decisions, not personal taste." },
      { text: "Average the findings and propose a mildly sweet, medium-sugar drink.", points: 2, feedback: "Compromising might result in a product that pleases nobody." },
      { text: "Analyze the methodology of both reports, identify the target demographics, and propose A/B field testing.", points: 5, feedback: "Excellent critical thinking. Validates data quality and proposes empirical testing." },
      { text: "Present both reports to the marketing director and ask them what to do.", points: 1, feedback: "Too passive. You should bring analyzed options, not raw conflicting data." }
    ]
  },
  // Ethics & Values
  {
    id: 7,
    domain: "Ethics",
    scenario: "A packaging supplier you are evaluating for a major contract sends an expensive gift basket and concert tickets to your home address during the bidding process.",
    options: [
      { text: "Keep the gifts but remain objective during the bidding process.", points: 0, feedback: "Violates corporate anti-bribery and compliance policies. Immediate red flag." },
      { text: "Share the gift basket with your team but return the concert tickets.", points: 1, feedback: "Still a violation. Any gift during a bidding process creates a conflict of interest." },
      { text: "Politely decline and return the gifts, and immediately report the incident to compliance/HR.", points: 5, feedback: "The only correct corporate response to maintain absolute integrity." },
      { text: "Return the gifts without telling anyone so the supplier doesn't get in trouble.", points: 2, feedback: "Fails to protect the company. Management needs to know a supplier uses these tactics." }
    ]
  },
  {
    id: 8,
    domain: "Sustainability",
    scenario: "You are tasked with choosing a new packaging material. Option A is standard plastic (cheapest). Option B is 100% biodegradable but costs 12% more, which might squeeze profit margins.",
    options: [
      { text: "Always choose Option A; the primary goal is maximizing short-term profit.", points: 1, feedback: "Short-sighted. Modern FMCGs are heavily committed to ESG and sustainability goals." },
      { text: "Choose Option B secretly and hope Finance doesn't notice the margin drop.", points: 0, feedback: "Highly unethical and will absolutely be discovered." },
      { text: "Prepare a business case for Option B, analyzing how the 'eco-friendly' angle could boost sales and brand loyalty to offset costs.", points: 5, feedback: "Strategic! Balances commercial reality with corporate sustainability goals." },
      { text: "Ask the supplier of Option B to illegally match Option A's price.", points: 0, feedback: "Unethical and terrible negotiation tactics." }
    ]
  },
  // Sales & Marketing
  {
    id: 9,
    domain: "Sales",
    scenario: "A major retail client is furious because a promotional display they ordered arrived damaged. They threaten to pull your product from their shelves.",
    options: [
      { text: "Blame the logistics company and give the client their phone number.", points: 0, feedback: "Never pass the buck to the client. You represent the brand's unified front." },
      { text: "Apologize profusely and offer them a massive discount on next month's order.", points: 2, feedback: "Apology is good, but offering massive discounts immediately damages profitability." },
      { text: "Take immediate ownership, arrange an emergency replacement display, and follow up personally.", points: 5, feedback: "Excellent client management. Solves the problem quickly and rebuilds trust." },
      { text: "Tell them to calm down as it's just a piece of cardboard.", points: 0, feedback: "Disrespectful and fails to understand the importance of retail execution." }
    ]
  },
  {
    id: 10,
    domain: "Marketing",
    scenario: "A new social media ad campaign for your brand is being heavily criticized online because a joke in the video was culturally misunderstood. Engagement is high, but sentiment is negative.",
    options: [
      { text: "Leave it up. All publicity is good publicity, and engagement is high.", points: 0, feedback: "In FMCG, brand reputation and cultural sensitivity are paramount. This is a PR disaster." },
      { text: "Argue with commenters online to explain the joke.", points: 1, feedback: "Never argue with consumers from a corporate account. It escalates the issue." },
      { text: "Immediately pause the campaign, alert PR/Legal, and draft a transparent, empathetic apology.", points: 5, feedback: "Decisive crisis management. Protects the brand's long-term reputation." },
      { text: "Delete the video quietly and pretend it never happened.", points: 2, feedback: "The internet never forgets. A quiet deletion without acknowledgment breeds distrust." }
    ]
  },
  // Time Management & Prioritization
  {
    id: 11,
    domain: "Prioritization",
    scenario: "It's 4:00 PM on Friday. Your manager urgently needs a data report, a key client is calling with a complaint, and you notice a major error in a marketing email scheduled to send at 4:15 PM.",
    options: [
      { text: "Do the manager's report first to impress your boss.", points: 2, feedback: "Fails to triage based on time-sensitivity. The email error will cause public damage." },
      { text: "Answer the client call while trying to type the manager's report.", points: 1, feedback: "Multitasking usually leads to poor results for both tasks." },
      { text: "Stop the scheduled email first, answer the client, and text your manager that the report will be 30 mins late.", points: 5, feedback: "Perfect triage. You stopped a public crisis, handled the external client, and communicated delays internally." },
      { text: "Log off. It's Friday and interns shouldn't have to deal with this much stress.", points: 0, feedback: "Shows zero resilience or professional responsibility." }
    ]
  },
  {
    id: 12,
    domain: "Project Management",
    scenario: "Halfway through your 8-week internship project, the company announces a sudden 20% budget cut across all departments. Your project can no longer be completed as originally planned.",
    options: [
      { text: "Continue as planned and hope they find extra money later.", points: 0, feedback: "Ignores reality and wastes company resources." },
      { text: "Give up on the project and ask for a completely new, cheaper assignment.", points: 1, feedback: "Shows a lack of adaptability and wastes the work done so far." },
      { text: "Re-evaluate the project scope, identify the most critical deliverables, and pitch a scaled-down 'Phase 1' version.", points: 5, feedback: "Highly agile. Demonstrates strong business acumen and adaptability." },
      { text: "Complain to other interns about how unfair the budget cuts are.", points: 0, feedback: "Unprofessional and destructive to team morale." }
    ]
  },
  // Cross-Functional
  {
    id: 13,
    domain: "Cross-Functional",
    scenario: "You are in Sales. To win a massive contract, a senior sales rep promises a delivery date that you know the Supply Chain team absolutely cannot meet. What do you do?",
    options: [
      { text: "Stay quiet. The senior rep's commission is on the line, and you are just an intern.", points: 1, feedback: "Fails to act with integrity. The company will eventually fail the client." },
      { text: "Yell at the senior rep in front of the client.", points: 0, feedback: "Extremely unprofessional and damages the company's image." },
      { text: "Pull the rep aside privately immediately after, present the supply chain data, and formulate a plan to manage the client's expectations.", points: 5, feedback: "Tactful, data-driven, and protects both the internal team and the client relationship." },
      { text: "Email the client directly to tell them the rep lied.", points: 0, feedback: "Breaks chain of command and severely damages the client's trust in the company." }
    ]
  },
  {
    id: 14,
    domain: "Workplace Culture",
    scenario: "During a team lunch, you notice a colleague continuously taking credit for ideas that were actually proposed by a quieter, junior member of the team.",
    options: [
      { text: "Say nothing to avoid creating an awkward situation.", points: 1, feedback: "Passive. Allows a toxic culture to develop." },
      { text: "Call out the colleague aggressively in front of everyone.", points: 2, feedback: "Creates unnecessary conflict and hostility." },
      { text: "During the next meeting, explicitly say, 'Building on [Junior's] excellent idea from yesterday...'", points: 5, feedback: "Brilliant tact. Professionally redirects credit to the rightful owner without starting a fight." },
      { text: "Report the colleague to HR immediately.", points: 1, feedback: "Over-escalation for a first-step resolution. Handle interpersonal issues locally first if possible." }
    ]
  },
  {
    id: 15,
    domain: "Adaptability",
    scenario: "You have spent three weeks designing a promotional campaign. Your manager reviews it and completely scraps it, saying market trends shifted yesterday and you must start over.",
    options: [
      { text: "Argue passionately that your original idea is still better.", points: 1, feedback: "Fails to recognize that FMCG moves fast; attachment to old ideas is dangerous." },
      { text: "Take it personally, become withdrawn, and do the bare minimum for the rewrite.", points: 0, feedback: "Shows poor emotional intelligence and lack of resilience." },
      { text: "Ask clarifying questions about the new market trends, file away your old work, and enthusiastically begin the pivot.", points: 5, feedback: "The ideal corporate mindset. Resilient, forward-looking, and adaptable." },
      { text: "Go above your manager to the Director to get your original idea approved.", points: 0, feedback: "Insubordination. Destroys trust with your direct manager." }
    ]
  }
];

const SituationalJudgment = () => {
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isFinished, setIsFinished] = useState(false);
  const [history, setHistory] = useState([]);

  // Initialize a random set of 5 questions on mount
  useEffect(() => {
    startNewSession();
  }, []);

  const startNewSession = () => {
    const shuffled = [...FULL_SJT_DATABASE].sort(() => 0.5 - Math.random());
    setSessionQuestions(shuffled.slice(0, 5));
    setCurrentQIndex(0);
    setScore(0);
    setShowFeedback(false);
    setSelectedOption(null);
    setIsFinished(false);
    setHistory([]);
  };

  if (sessionQuestions.length === 0) return <div className="p-8 text-center animate-pulse text-indigo-500 font-bold">Loading assessment protocol...</div>;

  const currentQ = sessionQuestions[currentQIndex];
  const maxScore = sessionQuestions.length * 5;
  const progressPercent = ((currentQIndex) / sessionQuestions.length) * 100;

  const handleOptionSelect = (index) => {
    if (showFeedback) return;
    setSelectedOption(index);
    setShowFeedback(true);
    
    const earnedPoints = currentQ.options[index].points;
    setScore(s => s + earnedPoints);
    
    setHistory([...history, {
      scenario: currentQ.scenario,
      domain: currentQ.domain,
      selectedText: currentQ.options[index].text,
      points: earnedPoints,
      feedback: currentQ.options[index].feedback
    }]);
  };

  const nextQuestion = () => {
    if (currentQIndex < sessionQuestions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setShowFeedback(false);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const percentage = (score / maxScore) * 100;
    
    let resultMessage = "";
    let colorClass = "";
    let Icon = CheckCircle2;

    if (percentage >= 80) {
      resultMessage = "Exceptional! You have the exact mindset of a future FMCG leader.";
      colorClass = "text-emerald-500";
      Icon = Trophy;
    } else if (percentage >= 60) {
      resultMessage = "Solid Potential. Focus slightly more on proactive solutions and team dynamics.";
      colorClass = "text-blue-500";
      Icon = Target;
    } else {
      resultMessage = "Needs Realignment. Review the feedback to better understand corporate priorities like safety, teamwork, and agility.";
      colorClass = "text-amber-500";
      Icon = AlertCircle;
    }

    return (
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-900/10 border border-white p-8 md:p-12 max-w-4xl mx-auto animate-fade-in">
        <div className="text-center mb-12">
          <div className={`bg-${colorClass.split('-')[1]}-50 p-6 rounded-full inline-block mb-6 shadow-inner`}>
            <Icon className={`h-20 w-20 ${colorClass}`} />
          </div>
          <h2 className="text-4xl font-black text-slate-800 mb-2">Assessment Complete</h2>
          <div className="flex justify-center items-end space-x-2 my-6">
            <span className={`text-7xl font-black tracking-tighter ${colorClass}`}>{score}</span>
            <span className="text-3xl font-bold text-slate-300 mb-2">/ {maxScore}</span>
          </div>
          <p className="text-xl font-medium text-slate-600 max-w-2xl mx-auto">{resultMessage}</p>
        </div>

        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
          <h3 className="text-2xl font-black text-slate-800 mb-8 text-center">Decision Analysis</h3>
          
          {history.map((item, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              {/* Timeline dot */}
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2
                ${item.points === 5 ? 'bg-emerald-500' : item.points > 0 ? 'bg-amber-400' : 'bg-rose-500'}`}>
                <span className="text-white font-bold text-sm">{item.points}</span>
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white border border-slate-100 shadow-lg shadow-slate-200/50 transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black uppercase tracking-wider text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">{item.domain}</span>
                  <span className="text-xs font-bold text-slate-400">Q{idx + 1}</span>
                </div>
                <p className="text-slate-700 text-sm font-medium mb-4">{item.scenario}</p>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4 text-sm font-medium text-slate-600">
                  <span className="text-slate-400 block mb-1 text-xs uppercase tracking-wider">Your Selection:</span>
                  {item.selectedText}
                </div>
                <div className={`p-4 rounded-xl text-sm font-medium leading-relaxed
                  ${item.points === 5 ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : 
                    item.points > 0 ? 'bg-amber-50 text-amber-800 border border-amber-100' : 
                    'bg-rose-50 text-rose-800 border border-rose-100'}`}>
                  <strong>Feedback:</strong> {item.feedback}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button onClick={startNewSession} className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-4 px-10 rounded-full shadow-xl shadow-indigo-500/30 transition-transform transform hover:-translate-y-1 text-lg">
            Start New Session
          </button>
          <p className="text-slate-400 text-sm mt-4 font-medium">Generates 5 new random scenarios.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-900/10 border border-white p-6 md:p-10 max-w-3xl mx-auto">
      
      {/* Header & Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-indigo-600 font-black uppercase tracking-widest text-xs mb-2 bg-indigo-50 px-3 py-1 rounded-full">
              <Activity size={14} /> <span>{currentQ.domain}</span>
            </div>
            <h2 className="text-3xl font-black text-slate-800">Scenario {currentQIndex + 1}</h2>
          </div>
          <div className="text-right">
            <span className="text-3xl font-black text-slate-300">{currentQIndex + 1}</span>
            <span className="text-xl font-bold text-slate-400">/{sessionQuestions.length}</span>
          </div>
        </div>
        
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-indigo-400 to-purple-500 h-full transition-all duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-10 bg-gradient-to-br from-slate-50 to-indigo-50/30 p-8 rounded-3xl border border-indigo-100/50 shadow-inner">
        <p className="text-xl text-slate-800 leading-relaxed font-semibold">
          {currentQ.scenario}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-4 mb-8">
        {currentQ.options.map((opt, idx) => {
          let btnClass = "w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 text-sm md:text-base font-medium relative overflow-hidden ";
          
          if (!showFeedback) {
            btnClass += "bg-white border-slate-200 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-100 hover:-translate-y-0.5 cursor-pointer text-slate-700";
          } else {
            btnClass += "cursor-default ";
            if (idx === selectedOption) {
              btnClass += opt.points === 5 
                ? "bg-emerald-50 border-emerald-500 text-emerald-900 shadow-md" 
                : "bg-amber-50 border-amber-500 text-amber-900 shadow-md";
            } else if (opt.points === 5) {
              btnClass += "bg-white border-emerald-400 ring-4 ring-emerald-50 text-slate-500"; 
            } else {
              btnClass += "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
            }
          }

          return (
            <button 
              key={idx} 
              onClick={() => handleOptionSelect(idx)}
              className={btnClass}
              disabled={showFeedback}
            >
              {opt.text}
            </button>
          );
        })}
      </div>

      {/* Feedback Area */}
      {showFeedback && (
        <div className="animate-fade-in mt-8">
          <div className={`p-6 rounded-2xl border mb-8 flex items-start space-x-4 shadow-sm ${
            currentQ.options[selectedOption].points === 5 
              ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 text-emerald-900' 
              : 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 text-amber-900'
          }`}>
            <div className="mt-1 bg-white p-2 rounded-full shadow-sm">
              {currentQ.options[selectedOption].points === 5 ? <CheckCircle2 size={24} className="text-emerald-500" /> : <AlertCircle size={24} className="text-amber-500"/>}
            </div>
            <div>
              <p className="font-black text-lg mb-1 tracking-tight">
                {currentQ.options[selectedOption].points === 5 ? 'Excellent Call' : 'Room for Improvement'} 
                <span className="ml-2 text-sm font-bold opacity-70">({currentQ.options[selectedOption].points}/5 Points)</span>
              </p>
              <p className="leading-relaxed font-medium opacity-90">{currentQ.options[selectedOption].feedback}</p>
            </div>
          </div>
          
          <div className="flex justify-end">
            <button 
              onClick={nextQuestion}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-full shadow-xl shadow-slate-900/20 transition-all transform hover:-translate-y-1 flex items-center"
            >
              {currentQIndex < sessionQuestions.length - 1 ? (
                <>Next Scenario <ChevronRight className="ml-2" size={20} /></>
              ) : (
                <>View Final Results <CheckCircle2 className="ml-2" size={20} /></>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
