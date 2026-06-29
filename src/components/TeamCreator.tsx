import React, { useState } from 'react';
import { Team, Player } from '../types';
import { Plus, HelpCircle, Save, Check } from 'lucide-react';
import { getFlagUrl } from '../mockData';

interface TeamCreatorProps {
  onTeamCreated: (team: Team) => void;
  onCancel?: () => void;
}

export default function TeamCreator({ onTeamCreated, onCancel }: TeamCreatorProps) {
  const [name, setName] = useState('');
  const [coach, setCoach] = useState('');
  const [stadium, setStadium] = useState('');
  const [description, setDescription] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [attackRating, setAttackRating] = useState(75);
  const [defenseRating, setDefenseRating] = useState(75);
  const [fifaRankingPoints, setFifaRankingPoints] = useState(1500);
  const [tacticalStyle, setTacticalStyle] = useState<'Posesión' | 'Contraataque' | 'Defensivo'>('Posesión');
  const [recentForm, setRecentForm] = useState<string[]>(['W', 'W', 'D', 'L', 'W', 'W', 'D', 'L', 'W', 'W', 'D', 'L']);
  const [recentGoalsScored, setRecentGoalsScored] = useState(24);
  const [recentGoalsConceded, setRecentGoalsConceded] = useState(14);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Standard country flag or preset logo if none provided
    const finalLogoUrl = logoUrl.trim() || getFlagUrl(name);

    // Initialize 10 standard players for the new team so it is immediately playable
    const defaultNames = {
      Portero: ['Arquero Titular'],
      Defensa: ['Central Lider', 'Lateral Derecho', 'Lateral Izquierdo'],
      Mediocampista: ['Pivote Organizador', 'Interior Ofensivo', 'Volante Mixto'],
      Delantero: ['Delantero Centro', 'Extremo Veloz', 'Extremo Técnico']
    };

    const presetPlayers: Player[] = [
      { id: `p-${Date.now()}-1`, name: defaultNames.Portero[0], position: 'Portero', number: 1, rating: 80, goals: 0, assists: 0, gamesPlayed: 10, yellowCards: 0, redCards: 0, fitness: 95, isInjured: false, isSuspended: false, goalsConceded: 12, saveRatio: 78, injuryProne: 15, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-2`, name: defaultNames.Defensa[0], position: 'Defensa', number: 4, rating: 78, goals: 1, assists: 0, gamesPlayed: 10, yellowCards: 2, redCards: 0, fitness: 92, isInjured: false, isSuspended: false, recoveryRate: 75, injuryProne: 20, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-3`, name: defaultNames.Defensa[1], position: 'Defensa', number: 2, rating: 76, goals: 0, assists: 1, gamesPlayed: 10, yellowCards: 1, redCards: 0, fitness: 90, isInjured: false, isSuspended: false, recoveryRate: 72, injuryProne: 18, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-4`, name: defaultNames.Defensa[2], position: 'Defensa', number: 3, rating: 75, goals: 0, assists: 2, gamesPlayed: 10, yellowCards: 3, redCards: 0, fitness: 95, isInjured: false, isSuspended: false, recoveryRate: 70, injuryProne: 22, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-5`, name: defaultNames.Mediocampista[0], position: 'Mediocampista', number: 5, rating: 79, goals: 1, assists: 3, gamesPlayed: 10, yellowCards: 2, redCards: 0, fitness: 96, isInjured: false, isSuspended: false, recoveryRate: 76, injuryProne: 25, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-6`, name: defaultNames.Mediocampista[1], position: 'Mediocampista', number: 8, rating: 82, goals: 3, assists: 4, gamesPlayed: 10, yellowCards: 1, redCards: 0, fitness: 92, isInjured: false, isSuspended: false, recoveryRate: 80, injuryProne: 20, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-7`, name: defaultNames.Mediocampista[2], position: 'Mediocampista', number: 10, rating: 80, goals: 2, assists: 5, gamesPlayed: 10, yellowCards: 0, redCards: 0, fitness: 95, isInjured: false, isSuspended: false, recoveryRate: 78, injuryProne: 24, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-8`, name: defaultNames.Delantero[0], position: 'Delantero', number: 9, rating: 83, goals: 8, assists: 1, gamesPlayed: 10, yellowCards: 1, redCards: 0, fitness: 100, isInjured: false, isSuspended: false, shotConversion: 34, injuryProne: 25, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-9`, name: defaultNames.Delantero[1], position: 'Delantero', number: 7, rating: 81, goals: 5, assists: 3, gamesPlayed: 10, yellowCards: 1, redCards: 0, fitness: 95, isInjured: false, isSuspended: false, shotConversion: 30, injuryProne: 28, consecutiveMatches: 0 },
      { id: `p-${Date.now()}-10`, name: defaultNames.Delantero[2], position: 'Delantero', number: 11, rating: 78, goals: 4, assists: 2, gamesPlayed: 10, yellowCards: 0, redCards: 0, fitness: 90, isInjured: false, isSuspended: false, shotConversion: 28, injuryProne: 30, consecutiveMatches: 0 }
    ];

    const newTeam: Team = {
      id: `team-${Date.now()}`,
      name: name.trim(),
      logoUrl: finalLogoUrl,
      description: description.trim() || 'Equipo de fútbol registrado en el pronosticador.',
      stadium: stadium.trim() || 'Estadio Municipal',
      coach: coach.trim() || 'Director Técnico',
      goalsFor: 24, // initialized with some basic average goals
      goalsAgainst: 18,
      matchesPlayed: 10,
      wins: 6,
      draws: 2,
      losses: 2,
      attackRating,
      defenseRating,
      fifaRankingPoints,
      tacticalStyle,
      recentForm,
      recentGoalsScored,
      recentGoalsConceded,
      recentForm12: recentForm,
      recentGoalsScored12: recentGoalsScored,
      recentGoalsConceded12: recentGoalsConceded,
      recentNews: [
        'Equipo recién incorporado a la base de datos de simulación.',
        'Se han definido las posiciones iniciales y la plantilla de jugadores.'
      ],
      matchHistory: [
        { id: `h-${Date.now()}-1`, opponentFifaPoints: 1550, opponentName: 'Rival Genérico', ourScore: 2, opponentScore: 1, result: 'W' },
        { id: `h-${Date.now()}-2`, opponentFifaPoints: 1480, opponentName: 'Oponente A', ourScore: 1, opponentScore: 1, result: 'D' },
        { id: `h-${Date.now()}-3`, opponentFifaPoints: 1600, opponentName: 'Oponente B', ourScore: 3, opponentScore: 0, result: 'W' }
      ],
      players: presetPlayers
    };

    onTeamCreated(newTeam);
    setSuccessMsg(true);
    setName('');
    setCoach('');
    setStadium('');
    setDescription('');
    setLogoUrl('');
    setAttackRating(75);
    setDefenseRating(75);
    setFifaRankingPoints(1500);
    setTacticalStyle('Posesión');
    setRecentForm(['W', 'W', 'D', 'L', 'W', 'W', 'D', 'L', 'W', 'W', 'D', 'L']);
    setRecentGoalsScored(24);
    setRecentGoalsConceded(14);
    setTimeout(() => {
      setSuccessMsg(false);
    }, 3000);
  };

  return (
    <div id="team-creator-form" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-bento-card max-w-2xl mx-auto relative overflow-hidden transition-all duration-300 hover:border-slate-700/60">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none" />

      <div className="flex items-center gap-3 mb-6 border-b border-slate-850 pb-4 relative z-10">
        <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
          <Plus className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold text-slate-100 uppercase tracking-tight">Crear Nuevo Equipo</h2>
          <p className="text-xs text-slate-400">Introduce la información administrativa para dar de alta al equipo y su plantilla inicial</p>
        </div>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 rounded-xl flex items-center gap-2 text-xs relative z-10">
          <Check className="w-4 h-4" />
          <span>¡Equipo creado con éxito! Se ha cargado una plantilla base de 10 jugadores. Puedes personalizarlos en la pestaña de Gestión de Equipos.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Nombre del Equipo *</label>
            <input
              type="text"
              required
              placeholder="Ej. Real Madrid, Boca Juniors, etc."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">URL del Escudo / Logo (Opcional)</label>
            <input
              type="url"
              placeholder="Ej. https://images.unsplash.com/..."
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Director Técnico / Entrenador</label>
            <input
              type="text"
              placeholder="Ej. Carlo Ancelotti"
              value={coach}
              onChange={(e) => setCoach(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Estadio Sede</label>
            <input
              type="text"
              placeholder="Ej. Santiago Bernabéu"
              value={stadium}
              onChange={(e) => setStadium(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Rating Ataque (10-100)</label>
            <input
              type="number"
              min="10"
              max="100"
              value={attackRating}
              onChange={(e) => setAttackRating(Math.max(10, Math.min(100, parseInt(e.target.value) || 0)))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Rating Defensa (10-100)</label>
            <input
              type="number"
              min="10"
              max="100"
              value={defenseRating}
              onChange={(e) => setDefenseRating(Math.max(10, Math.min(100, parseInt(e.target.value) || 0)))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Puntos Ranking FIFA</label>
            <input
              type="number"
              min="100"
              max="3000"
              value={fifaRankingPoints}
              onChange={(e) => setFifaRankingPoints(Math.max(100, Math.min(3000, parseInt(e.target.value) || 1500)))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold font-mono"
              placeholder="Ej. 1650"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Estilo Táctico</label>
            <select
              value={tacticalStyle}
              onChange={(e) => setTacticalStyle(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-semibold"
            >
              <option value="Posesión">Posesión de Balón</option>
              <option value="Contraataque">Contraataque Veloz</option>
              <option value="Defensivo">Defensivo (Autobús)</option>
            </select>
          </div>
        </div>

        {/* Recent matches form & goals section */}
        <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-3 shadow-inner">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Últimos 12 Partidos (Historial Reciente)</h4>
            <div className="text-[10px] text-slate-500 font-semibold">Goles a favor, en contra y racha de partidos</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">Goles a Favor (12 part.)</label>
                <span className="text-[10px] text-emerald-400 font-semibold font-mono bg-emerald-500/5 px-1.5 py-0.5 rounded border border-emerald-500/10">Media: {(recentGoalsScored / 12).toFixed(1)}/p</span>
              </div>
              <input
                type="number"
                min="0"
                value={recentGoalsScored}
                onChange={(e) => setRecentGoalsScored(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono font-semibold"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">Goles en Contra (12 part.)</label>
                <span className="text-[10px] text-red-400 font-semibold font-mono bg-red-500/5 px-1.5 py-0.5 rounded border border-red-500/10">Media: {(recentGoalsConceded / 12).toFixed(1)}/p</span>
              </div>
              <input
                type="number"
                min="0"
                value={recentGoalsConceded}
                onChange={(e) => setRecentGoalsConceded(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono font-semibold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Racha (12 part., click p/ rotar)</label>
              <div className="flex flex-wrap gap-1 mt-0.5">
                {recentForm.map((result, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      const nextResult = result === 'W' ? 'D' : result === 'D' ? 'L' : 'W';
                      const newForm = [...recentForm];
                      newForm[idx] = nextResult;
                      setRecentForm(newForm);
                    }}
                    className={`w-6 h-6 rounded-md flex items-center justify-center font-bold font-mono text-[10px] cursor-pointer transition-all border ${
                      result === 'W' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/25 shadow-[0_0_10px_rgba(16,185,129,0.05)]' 
                        : result === 'D'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/25 shadow-[0_0_10px_rgba(245,158,11,0.05)]'
                        : 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/25 shadow-[0_0_10px_rgba(239,68,68,0.05)]'
                    }`}
                    title="W = Victoria, D = Empate, L = Derrota"
                  >
                    {result}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Descripción / Historia corta</label>
          <textarea
            placeholder="Introduce una breve reseña del equipo, su estilo táctico o trayectoria."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition-all resize-none font-semibold"
          />
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex gap-3 shadow-inner">
          <HelpCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          <div className="text-[11px] text-slate-400 leading-normal">
            <span className="font-bold text-slate-200">Automatización de Plantilla:</span> Al presionar Guardar, el sistema genera de forma automática un equipo de fútbol inicial estructurado con un portero, tres defensas, tres mediocampistas y tres delanteros. Esto te evitará tener que rellenar jugador por jugador, permitiéndote simular de inmediato.
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Crear Equipo</span>
          </button>
        </div>
      </form>
    </div>
  );
}
