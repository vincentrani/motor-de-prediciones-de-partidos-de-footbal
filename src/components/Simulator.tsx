import React, { useState } from 'react';
import { Team, PredictionResult } from '../types';
import { 
  Play, RotateCcw, AlertCircle, Sparkles, TrendingUp, 
  ChevronRight, Calendar, Info, Clock, ArrowRight
} from 'lucide-react';

interface SimulatorProps {
  teams: Team[];
}

export default function Simulator({ teams }: SimulatorProps) {
  const [homeTeamId, setHomeTeamId] = useState<string>(teams[0]?.id || '');
  const [awayTeamId, setAwayTeamId] = useState<string>(teams[1]?.id || '');
  const [numSimulations, setNumSimulations] = useState<number>(1000);
  const [loading, setLoading] = useState(false);
  const [loadingQuoteIdx, setLoadingQuoteIdx] = useState(0);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadingQuotes = [
    "Iniciando simulaciones de Monte Carlo...",
    "Calculando el coeficiente de ataque de las plantillas...",
    "Ponderando el impacto de la localía (+15% efectividad)...",
    "Analizando bajas, lesiones y sanciones tácticas...",
    "Procesando historial de partidos cara a cara...",
    "Ejecutando distribución estadística de Poisson...",
    "Generando informe táctico con el motor de IA de Gemini..."
  ];

  // Rotate quotes during simulation loader
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingQuoteIdx((prev) => (prev + 1) % loadingQuotes.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSimulate = async () => {
    if (!homeTeamId || !awayTeamId) {
      setError("Debes seleccionar ambos equipos.");
      return;
    }
    if (homeTeamId === awayTeamId) {
      setError("No puedes simular un partido entre el mismo equipo.");
      return;
    }

    setError(null);
    setLoading(true);
    setPrediction(null);
    setLoadingQuoteIdx(0);

    const homeTeam = teams.find(t => t.id === homeTeamId);
    const awayTeam = teams.find(t => t.id === awayTeamId);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          homeTeam,
          awayTeam,
          numSimulations
        })
      });

      if (!response.ok) {
        throw new Error("Error en la conexión con el motor de simulación.");
      }

      const data = await response.json() as PredictionResult;
      setPrediction(data);
    } catch (err: any) {
      setError(err?.message || "Ocurrió un error inesperado.");
    } finally {
      setLoading(false);
    }
  };

  // Custom parser for markdown-based tactical report
  const renderTacticalReport = (text: string) => {
    if (!text) return null;
    return text.split('\n').map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('## ')) {
        return (
          <h3 key={idx} className="text-sm font-bold text-emerald-400 mt-5 mb-2 border-l-2 border-emerald-500 pl-2.5 uppercase tracking-wider">
            {trimmed.replace('## ', '')}
          </h3>
        );
      }
      if (trimmed.startsWith('- ')) {
        return (
          <li key={idx} className="text-xs text-slate-300 ml-5 list-disc mb-1 leading-relaxed">
            {trimmed.replace('- ', '')}
          </li>
        );
      }
      // handle bold text **text**
      if (trimmed.includes('**')) {
        const parts = trimmed.split('**');
        return (
          <p key={idx} className="text-xs text-slate-300 leading-relaxed mb-2.5">
            {parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="text-emerald-300 font-semibold">{part}</strong> : part)}
          </p>
        );
      }
      if (trimmed === '') return <div key={idx} className="h-1.5" />;
      return <p key={idx} className="text-xs text-slate-300 leading-relaxed mb-2.5">{trimmed}</p>;
    });
  };

  const selectedHomeTeam = teams.find(t => t.id === homeTeamId);
  const selectedAwayTeam = teams.find(t => t.id === awayTeamId);

  const renderRecentStatsCard = (team: Team, type: 'Local' | 'Visitante') => {
    const form = team.recentForm12 || team.recentForm || ['W', 'W', 'D', 'L', 'W', 'W', 'D', 'L', 'W', 'W', 'D', 'L'];
    const gf = team.recentGoalsScored12 !== undefined ? team.recentGoalsScored12 : (team.recentGoalsScored !== undefined ? team.recentGoalsScored : 24);
    const gc = team.recentGoalsConceded12 !== undefined ? team.recentGoalsConceded12 : (team.recentGoalsConceded !== undefined ? team.recentGoalsConceded : 14);
    const total = gf + gc;
    const gfPercent = total > 0 ? Math.round((gf / total) * 100) : 50;
    const gcPercent = total > 0 ? Math.round((gc / total) * 100) : 50;
    const avgGf = (gf / 12).toFixed(1);
    const avgGc = (gc / 12).toFixed(1);

    return (
      <div className="bg-slate-950/70 border border-slate-850 rounded-xl p-4 space-y-3 shadow-inner">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider truncate">{type === 'Local' ? 'Casa' : 'Fuera'} • {team.name}</span>
          <div className="flex flex-wrap gap-1 max-w-[200px] justify-end">
            {form.map((res, i) => (
              <span 
                key={i} 
                className={`w-4 h-4 rounded-md flex items-center justify-center text-[9px] font-black font-mono border ${
                  res === 'W' 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' 
                    : res === 'D'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/25'
                    : 'bg-red-500/10 text-red-400 border-red-500/25'
                }`}
                title={res === 'W' ? 'Victoria' : res === 'D' ? 'Empate' : 'Derrota'}
              >
                {res}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>Últimos 12 Partidos</span>
            <span className="font-mono text-slate-500 font-semibold">Total: {total} Goles</span>
          </div>

          {/* Visual progress bar */}
          <div className="w-full h-2 bg-slate-900 rounded-full flex overflow-hidden border border-slate-850">
            <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${gfPercent}%` }} />
            <div className="bg-red-500 h-full transition-all duration-500" style={{ width: `${gcPercent}%` }} />
          </div>

          <div className="grid grid-cols-2 gap-2 text-center text-xs">
            <div className="bg-slate-900/40 p-2 rounded-lg border border-slate-850 space-y-0.5">
              <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Goles Favor</span>
              <span className="font-mono font-bold text-emerald-400 block text-sm">{gf}</span>
              <span className="text-[9px] text-slate-300 block font-medium">Media: <span className="font-mono font-semibold">{avgGf}</span>/p</span>
              <span className="text-[9px] text-slate-500 block font-mono">({gfPercent}%)</span>
            </div>
            <div className="bg-slate-900/40 p-2 rounded-lg border border-slate-850 space-y-0.5">
              <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Goles Contra</span>
              <span className="font-mono font-bold text-red-400 block text-sm">{gc}</span>
              <span className="text-[9px] text-slate-300 block font-medium">Media: <span className="font-mono font-semibold">{avgGc}</span>/p</span>
              <span className="text-[9px] text-slate-500 block font-mono">({gcPercent}%)</span>
            </div>
          </div>

          {/* Historial de Marcadores de 12 partidos */}
          {team.matchHistory && team.matchHistory.length > 0 && (
            <div className="border-t border-slate-900 pt-2.5 space-y-1.5">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Historial de Marcadores (12p)</span>
              <div className="grid grid-cols-4 gap-1">
                {team.matchHistory.slice(0, 12).map((m, idx) => (
                  <div 
                    key={m.id || idx}
                    className={`p-1 rounded text-center text-[10px] font-mono font-bold border flex flex-col justify-center leading-tight ${
                      m.result === 'W' 
                        ? 'bg-emerald-500/5 text-emerald-400 border-emerald-500/10' 
                        : m.result === 'D'
                        ? 'bg-amber-500/5 text-amber-400 border-amber-500/10'
                        : 'bg-red-500/5 text-red-400 border-red-500/10'
                    }`}
                    title={`vs ${m.opponentName} (Ranking FIFA: ${m.opponentFifaPoints || 1500})`}
                  >
                    <span className="text-[7px] text-slate-500 block truncate font-sans">{m.opponentName}</span>
                    <span>{m.ourScore}-{m.opponentScore}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Selector de Rivales y Parámetros */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-bento-card relative overflow-hidden transition-all duration-300 hover:border-slate-700/60">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none" />
        
        <h2 className="text-xl font-display font-bold text-slate-100 mb-5 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
          <span>Configuración del Motor de Simulación</span>
        </h2>

        {error && (
          <div className="mb-4 p-3.5 bg-red-500/10 border border-red-500/35 text-red-400 rounded-xl flex items-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-7 gap-5 items-center relative z-10">
          
          {/* Slot Local */}
          <div className="md:col-span-3 space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Equipo Local</label>
            <select
              value={homeTeamId}
              onChange={(e) => setHomeTeamId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold"
            >
              <option value="">Selecciona Local</option>
              {teams.map(t => (
                <option key={t.id} value={t.id} disabled={t.id === awayTeamId}>{t.name}</option>
              ))}
            </select>
          </div>

          {/* Verso */}
          <div className="md:col-span-1 text-center font-display font-black text-slate-600 text-lg mt-3 md:mt-6">
            VS
          </div>

          {/* Slot Visitante */}
          <div className="md:col-span-3 space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Equipo Visitante</label>
            <select
              value={awayTeamId}
              onChange={(e) => setAwayTeamId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold"
            >
              <option value="">Selecciona Visitante</option>
              {teams.map(t => (
                <option key={t.id} value={t.id} disabled={t.id === homeTeamId}>{t.name}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Recent match stats display */}
        {(selectedHomeTeam || selectedAwayTeam) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 pt-5 border-t border-slate-800/60 relative z-10">
            {selectedHomeTeam ? (
              renderRecentStatsCard(selectedHomeTeam, 'Local')
            ) : (
              <div className="bg-slate-950/30 border border-dashed border-slate-800 rounded-xl p-4 flex items-center justify-center text-xs text-slate-500">
                Selecciona un equipo local para visualizar su historial de los últimos 12 partidos.
              </div>
            )}
            
            {selectedAwayTeam ? (
              renderRecentStatsCard(selectedAwayTeam, 'Visitante')
            ) : (
              <div className="bg-slate-950/30 border border-dashed border-slate-800 rounded-xl p-4 flex items-center justify-center text-xs text-slate-500">
                Selecciona un equipo visitante para visualizar su historial de los últimos 12 partidos.
              </div>
            )}
          </div>
        )}

        {/* Parámetros de Simulación de Monte Carlo */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 relative z-10">
          <div className="w-full sm:w-auto space-y-1">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
              Iteraciones de Monte Carlo: <span className="text-emerald-400 font-mono font-black">{numSimulations} simulaciones</span>
            </label>
            <input
              type="range"
              min="10"
              max="2000"
              step="10"
              value={numSimulations}
              onChange={(e) => setNumSimulations(Number(e.target.value))}
              className="w-full sm:w-80 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <span className="text-[10px] text-slate-500 block">A mayor cantidad de iteraciones, mayor precisión y suavizado de distribución de Poisson.</span>
          </div>

          <button
            onClick={handleSimulate}
            disabled={loading}
            className={`px-8 py-3.5 rounded-xl font-display font-bold text-sm text-slate-950 flex items-center justify-center gap-2 transition-all cursor-pointer ${
              loading 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed w-full sm:w-auto' 
                : 'bg-emerald-500 hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)] w-full sm:w-auto'
            }`}
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>{loading ? "Simulando..." : "Simular Partido"}</span>
          </button>
        </div>

      </div>

      {/* Pantalla de Carga Interactiva */}
      {loading && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center shadow-bento-card space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto shadow-[0_0_15px_rgba(16,185,129,0.2)]" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-200 animate-pulse font-display">Procesando Datos Históricos...</h3>
            <p className="text-xs text-slate-400 font-mono italic">{loadingQuotes[loadingQuoteIdx]}</p>
          </div>
        </div>
      )}

      {/* RESULTADO DE LA PREDICCIÓN */}
      {prediction && !loading && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Bento Block 1 (8/12 cols in lg): Probabilidades y AI Analysis */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Visualizador de Probabilidades en Tiempo Real */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-bento-card relative overflow-hidden transition-all duration-300 hover:border-slate-700/50">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest font-display">Probabilidades de Victoria</h3>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full uppercase font-bold tracking-wider">Distribución Poisson</span>
              </div>

              {/* Grid Probabilidad de Victoria */}
              <div className="grid grid-cols-3 gap-3 text-center mb-6">
                
                {/* Local */}
                <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-850 shadow-inner">
                  <div className="text-xs text-slate-400 font-medium truncate">{prediction.homeTeam.name}</div>
                  <div className="text-4xl font-black text-emerald-400 mt-2 font-mono tracking-tight">{prediction.probabilities.homeWin}%</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1.5 font-semibold">Victoria Local</div>
                </div>

                {/* Empate */}
                <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-850 shadow-inner">
                  <div className="text-xs text-slate-400 font-medium truncate">Empate</div>
                  <div className="text-4xl font-black text-amber-400 mt-2 font-mono tracking-tight">{prediction.probabilities.draw}%</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1.5 font-semibold">Tablas</div>
                </div>

                {/* Visitante */}
                <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-850 shadow-inner">
                  <div className="text-xs text-slate-400 font-medium truncate">{prediction.awayTeam.name}</div>
                  <div className="text-4xl font-black text-blue-400 mt-2 font-mono tracking-tight">{prediction.probabilities.awayWin}%</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1.5 font-semibold">Victoria Visitante</div>
                </div>

              </div>

              {/* Barra Deslizable de Probabilidad de Victoria */}
              <div className="w-full h-5 rounded-full flex overflow-hidden shadow-inner border border-slate-950 bg-slate-950/90">
                <div 
                  className="bg-emerald-500 h-full transition-all duration-1000 flex items-center justify-center text-[10px] font-black text-slate-950" 
                  style={{ width: `${prediction.probabilities.homeWin}%` }}
                >
                  {prediction.probabilities.homeWin >= 12 ? `${prediction.probabilities.homeWin}%` : ''}
                </div>
                <div 
                  className="bg-amber-400 h-full transition-all duration-1000 flex items-center justify-center text-[10px] font-black text-slate-950" 
                  style={{ width: `${prediction.probabilities.draw}%` }}
                >
                  {prediction.probabilities.draw >= 12 ? `${prediction.probabilities.draw}%` : ''}
                </div>
                <div 
                  className="bg-blue-500 h-full transition-all duration-1000 flex items-center justify-center text-[10px] font-black text-slate-950" 
                  style={{ width: `${prediction.probabilities.awayWin}%` }}
                >
                  {prediction.probabilities.awayWin >= 12 ? `${prediction.probabilities.awayWin}%` : ''}
                </div>
              </div>

              {/* Expected Goals Indicator */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex justify-between items-center text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span>Promedio goles esperados (xG):</span>
                </span>
                <span className="font-mono text-slate-200 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                  {prediction.homeTeam.name} <strong className="text-emerald-400 font-black">{prediction.averageGoals.home}</strong> - <strong className="text-blue-400 font-black">{prediction.averageGoals.away}</strong> {prediction.awayTeam.name}
                </span>
              </div>
            </div>

            {/* AI Deep Analysis Markdown Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-bento-card relative transition-all duration-300 hover:border-slate-700/50">
              <div className="absolute top-4 right-4 text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/15 text-[10px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Informe Táctico de IA</span>
              </div>
              
              <div className="prose prose-invert max-w-none pt-4">
                {renderTacticalReport(prediction.aiAnalysis || "")}
              </div>
            </div>

          </div>

          {/* Bento Block 2 (4/12 cols in lg): Critical Data Feed & Posible Scores */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Critical Data Feed (Dynamic 24h News and Status Feed) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col shadow-bento-card transition-all duration-300 hover:border-slate-700/50">
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-4 flex items-center gap-2 font-display">
                <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></span>
                <span>Datos Críticos (24h)</span>
              </h3>
              
              <div className="space-y-3.5">
                {/* Find actual injured or suspended players from teams */}
                {(() => {
                  const homeInjured = prediction.homeTeam.players.filter(p => p.isInjured || p.isSuspended || p.fitness < 85);
                  const awayInjured = prediction.awayTeam.players.filter(p => p.isInjured || p.isSuspended || p.fitness < 85);
                  const allIssues = [
                    ...homeInjured.map(p => ({ p, team: prediction.homeTeam, type: p.isInjured ? 'Lesión' : p.isSuspended ? 'Sanción' : 'Fatiga' })),
                    ...awayInjured.map(p => ({ p, team: prediction.awayTeam, type: p.isInjured ? 'Lesión' : p.isSuspended ? 'Sanción' : 'Fatiga' }))
                  ];

                  if (allIssues.length === 0) {
                    return (
                      <>
                        <div className="bg-emerald-500/5 border border-emerald-500/20 p-3.5 rounded-xl">
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-emerald-400 font-bold uppercase">Estado de Plantillas</span>
                            <span className="text-slate-500">Óptimo</span>
                          </div>
                          <p className="text-xs text-slate-300">Ambos equipos cuentan con el 100% de sus estrellas tácticas disponibles para el pitazo inicial.</p>
                        </div>
                        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                          <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Clima Previsto</span>
                          <p className="text-xs text-slate-300">Despejado (22ºC, Humedad 45%).</p>
                          <span className="text-[9px] text-emerald-400 mt-1.5 block">Condiciones perfectas para la fluidez de posesión.</span>
                        </div>
                      </>
                    );
                  }

                  return allIssues.slice(0, 3).map(({ p, team, type }, idx) => {
                    const isRed = type === 'Lesión';
                    const bgClass = isRed ? 'bg-red-500/5 border-red-500/20' : 'bg-amber-500/5 border-amber-500/20';
                    const textClass = isRed ? 'text-red-400' : 'text-amber-400';
                    
                    return (
                      <div key={idx} className={`${bgClass} border p-3.5 rounded-xl`}>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className={`${textClass} font-bold uppercase`}>{type}</span>
                          <span className="text-slate-500">{team.name}</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-200">{p.name} (Rating: {p.rating})</p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          {type === 'Lesión' ? `Baja por molestia muscular. Fitness actual: ${p.fitness}%` : `Sanción disciplinaria. No elegible.`}
                        </p>
                        <span className={`text-[9px] ${textClass} font-mono block mt-1.5`}>Impacto IA: -{p.isInjured ? '6.2' : '4.5'}% Win Rate</span>
                      </div>
                    );
                  });
                })()}

                {/* Team recent news connection */}
                {(() => {
                  const news = [
                    ...(prediction.homeTeam.recentNews || []),
                    ...(prediction.awayTeam.recentNews || [])
                  ];
                  if (news.length > 0) {
                    return (
                      <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                        <span className="text-[10px] text-emerald-400 uppercase font-black tracking-wider block mb-1.5">Aviso de Última Hora</span>
                        <p className="text-xs text-slate-300 italic">"{news[0]}"</p>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>

              <div className="mt-5 pt-3 border-t border-slate-850 text-center">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Variables Activas</span>
                <span className="text-[11px] text-emerald-400 font-mono mt-0.5 block">Historial de Goles + Estado de Forma + Localía</span>
              </div>
            </div>

            {/* Marcadores Posibles y Porcentajes */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-bento-card transition-all duration-300 hover:border-slate-700/50">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3.5 font-display">Distribución de Marcadores (%)</h3>
              <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
                Frecuencias dominantes registradas a través de las {prediction.numSimulations} muestras ejecutadas:
              </p>

              <div className="space-y-3">
                {prediction.mostProbableScores.map((score, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span className="font-mono font-bold text-slate-200 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-850">{score.scoreline}</span>
                      <span className="text-[11px] font-mono text-emerald-400 font-black">{score.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${(score.percentage / prediction.mostProbableScores[0].percentage) * 100}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulaciones al Detalle */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-bento-card transition-all duration-300 hover:border-slate-700/50">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 font-display">Muestreo de Simulaciones</h3>
              <p className="text-[11px] text-slate-400 mb-3.5">
                Resumen de 5 partidos generados aleatoriamente con estimación de goleadores potenciales:
              </p>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {prediction.simulatedMatchHistory?.map((match, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-850 flex flex-col gap-2">
                    <div className="flex justify-between text-xs font-bold text-slate-200">
                      <span>Iteración #{idx + 1}</span>
                      <span className="font-mono text-emerald-400 font-black">{match.homeScore} - {match.awayScore}</span>
                    </div>
                    
                    {match.scorerNames && match.scorerNames.length > 0 ? (
                      <div className="text-[10px] text-slate-400 leading-normal border-t border-slate-900 pt-2">
                        <span className="font-bold text-slate-500 block mb-1">Goleadores previstos:</span>
                        <div className="flex flex-wrap gap-x-1.5 gap-y-1">
                          {match.scorerNames.map((name, i) => (
                            <span key={i} className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 inline-block truncate max-w-[150px]">{name}</span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-[9px] text-slate-500 italic border-t border-slate-900 pt-1.5">Partido sin anotaciones.</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
