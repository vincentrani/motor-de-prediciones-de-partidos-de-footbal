import React, { useState } from 'react';
import { Team, Player, MatchRecord } from '../types';
import { 
  Users, TrendingUp, AlertTriangle, Calendar, Plus, Trash2, 
  ChevronRight, Save, Award, Info, Activity, ShieldAlert
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface TeamManagerProps {
  teams: Team[];
  onUpdateTeam: (updatedTeam: Team) => void;
  onDeleteTeam: (teamId: string) => void;
}

export default function TeamManager({ teams, onUpdateTeam, onDeleteTeam }: TeamManagerProps) {
  const [selectedTeamId, setSelectedTeamId] = useState<string>(teams[0]?.id || '');
  const selectedTeam = teams.find(t => t.id === selectedTeamId) || teams[0];

  // Forms states
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [playerName, setPlayerName] = useState('');
  const [playerPosition, setPlayerPosition] = useState<'Portero' | 'Defensa' | 'Mediocampista' | 'Delantero'>('Mediocampista');
  const [playerNumber, setPlayerNumber] = useState(10);
  const [playerRating, setPlayerRating] = useState(80);
  const [playerGoals, setPlayerGoals] = useState(0);
  const [playerAssists, setPlayerAssists] = useState(0);
  const [playerGoalsConceded, setPlayerGoalsConceded] = useState(0);
  const [playerFitness, setPlayerFitness] = useState(100);
  const [playerInjured, setPlayerInjured] = useState(false);
  const [playerSuspended, setPlayerSuspended] = useState(false);
  const [playerIsStarter, setPlayerIsStarter] = useState(true);
  const [playerSaveRatio, setPlayerSaveRatio] = useState(75);
  const [playerShotConversion, setPlayerShotConversion] = useState(30);
  const [playerRecoveryRate, setPlayerRecoveryRate] = useState(70);
  const [playerInjuryProne, setPlayerInjuryProne] = useState(20);
  const [playerConsecutiveMatches, setPlayerConsecutiveMatches] = useState(0);

  // New news item state
  const [newNews, setNewNews] = useState('');

  // Past match history manual entry state
  const [pastOpponent, setPastOpponent] = useState('');
  const [pastOurScore, setPastOurScore] = useState(0);
  const [pastOpponentScore, setPastOpponentScore] = useState(0);
  const [pastOpponentFifaPoints, setPastOpponentFifaPoints] = useState(1500);

  // Overall stats editor
  const [stadium, setStadium] = useState(selectedTeam?.stadium || '');
  const [coach, setCoach] = useState(selectedTeam?.coach || '');
  const [desc, setDesc] = useState(selectedTeam?.description || '');
  const [attackRating, setAttackRating] = useState(selectedTeam?.attackRating || 75);
  const [defenseRating, setDefenseRating] = useState(selectedTeam?.defenseRating || 75);
  const [fifaRankingPoints, setFifaRankingPoints] = useState(selectedTeam?.fifaRankingPoints || 1500);
  const [tacticalStyle, setTacticalStyle] = useState<'Posesión' | 'Contraataque' | 'Defensivo'>(selectedTeam?.tacticalStyle || 'Posesión');
  const [recentForm, setRecentForm] = useState<string[]>(selectedTeam?.recentForm12 || selectedTeam?.recentForm || ['W', 'W', 'D', 'L', 'W', 'W', 'D', 'L', 'W', 'W', 'D', 'L']);
  const [recentGoalsScored, setRecentGoalsScored] = useState(selectedTeam?.recentGoalsScored12 || selectedTeam?.recentGoalsScored || 24);
  const [recentGoalsConceded, setRecentGoalsConceded] = useState(selectedTeam?.recentGoalsConceded12 || selectedTeam?.recentGoalsConceded || 14);
  const [editMatchHistory, setEditMatchHistory] = useState<MatchRecord[]>(selectedTeam?.matchHistory || []);

  // Reset overall stats when team changes
  React.useEffect(() => {
    if (selectedTeam) {
      setStadium(selectedTeam.stadium || '');
      setCoach(selectedTeam.coach || '');
      setDesc(selectedTeam.description || '');
      setAttackRating(selectedTeam.attackRating || 75);
      setDefenseRating(selectedTeam.defenseRating || 75);
      setFifaRankingPoints(selectedTeam.fifaRankingPoints || 1500);
      setTacticalStyle(selectedTeam.tacticalStyle || 'Posesión');
      setRecentForm(selectedTeam.recentForm12 || selectedTeam.recentForm || ['W', 'W', 'D', 'L', 'W', 'W', 'D', 'L', 'W', 'W', 'D', 'L']);
      setRecentGoalsScored(selectedTeam.recentGoalsScored12 || selectedTeam.recentGoalsScored || 24);
      setRecentGoalsConceded(selectedTeam.recentGoalsConceded12 || selectedTeam.recentGoalsConceded || 14);
      setEditMatchHistory(selectedTeam.matchHistory || []);
    }
  }, [selectedTeamId]);

  const handleUpdateMatchHistoryItem = (index: number, field: keyof MatchRecord, value: any) => {
    const updated = [...editMatchHistory];
    if (!updated[index]) return;

    updated[index] = {
      ...updated[index],
      [field]: value
    };

    if (field === 'ourScore' || field === 'opponentScore') {
      const ourScore = Number(field === 'ourScore' ? value : updated[index].ourScore);
      const opponentScore = Number(field === 'opponentScore' ? value : updated[index].opponentScore);
      updated[index].result = ourScore > opponentScore ? 'W' : ourScore < opponentScore ? 'L' : 'D';
    }

    setEditMatchHistory(updated);

    // Recalculate recent goals and form dynamically
    const first12 = updated.slice(0, 12);
    const sumGoalsScored = first12.reduce((sum, m) => sum + m.ourScore, 0);
    const sumGoalsConceded = first12.reduce((sum, m) => sum + m.opponentScore, 0);
    const formList = first12.map(m => m.result);

    setRecentGoalsScored(sumGoalsScored);
    setRecentGoalsConceded(sumGoalsConceded);
    setRecentForm(formList);
  };

  if (!selectedTeam) {
    return (
      <div className="text-center p-12 bg-slate-900 border border-slate-800 rounded-xl">
        <p className="text-slate-400">No hay equipos registrados en el sistema. Crea uno en la pestaña anterior.</p>
      </div>
    );
  }

  // Handle Player Edit Select
  const handleEditPlayer = (p: Player) => {
    setEditingPlayerId(p.id);
    setPlayerName(p.name);
    setPlayerPosition(p.position as any);
    setPlayerNumber(p.number);
    setPlayerRating(p.rating);
    setPlayerGoals(p.goals);
    setPlayerAssists(p.assists || 0);
    setPlayerGoalsConceded(p.goalsConceded || 0);
    setPlayerFitness(p.fitness);
    setPlayerInjured(p.isInjured);
    setPlayerSuspended(p.isSuspended);
    setPlayerIsStarter(p.isStarter ?? true);
    setPlayerSaveRatio(p.saveRatio || 75);
    setPlayerShotConversion(p.shotConversion || 30);
    setPlayerRecoveryRate(p.recoveryRate || 70);
    setPlayerInjuryProne(p.injuryProne || 20);
    setPlayerConsecutiveMatches(p.consecutiveMatches || 0);
  };

  // Save Player Stats
  const handleSavePlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    let updatedPlayers: Player[];

    if (editingPlayerId) {
      // Edit existing
      updatedPlayers = selectedTeam.players.map(p => {
        if (p.id === editingPlayerId) {
          return {
            ...p,
            name: playerName.trim(),
            position: playerPosition,
            number: Number(playerNumber),
            rating: Number(playerRating),
            goals: Number(playerGoals),
            assists: Number(playerAssists),
            fitness: Number(playerFitness),
            isInjured: playerInjured,
            isSuspended: playerSuspended,
            isStarter: playerIsStarter,
            goalsConceded: playerPosition === 'Portero' ? Number(playerGoalsConceded) : undefined,
            saveRatio: playerPosition === 'Portero' ? Number(playerSaveRatio) : undefined,
            shotConversion: playerPosition === 'Delantero' ? Number(playerShotConversion) : undefined,
            recoveryRate: (playerPosition === 'Defensa' || playerPosition === 'Mediocampista') ? Number(playerRecoveryRate) : undefined,
            injuryProne: Number(playerInjuryProne),
            consecutiveMatches: Number(playerConsecutiveMatches)
          };
        }
        return p;
      });
    } else {
      // Add new player
      const newPlayer: Player = {
        id: `p-${Date.now()}`,
        name: playerName.trim(),
        position: playerPosition,
        number: Number(playerNumber),
        rating: Number(playerRating),
        goals: Number(playerGoals),
        assists: Number(playerAssists),
        gamesPlayed: 1,
        yellowCards: 0,
        redCards: 0,
        fitness: Number(playerFitness),
        isInjured: playerInjured,
        isSuspended: playerSuspended,
        isStarter: playerIsStarter,
        goalsConceded: playerPosition === 'Portero' ? Number(playerGoalsConceded) : undefined,
        saveRatio: playerPosition === 'Portero' ? Number(playerSaveRatio) : undefined,
        shotConversion: playerPosition === 'Delantero' ? Number(playerShotConversion) : undefined,
        recoveryRate: (playerPosition === 'Defensa' || playerPosition === 'Mediocampista') ? Number(playerRecoveryRate) : undefined,
        injuryProne: Number(playerInjuryProne),
        consecutiveMatches: Number(playerConsecutiveMatches)
      };
      updatedPlayers = [...selectedTeam.players, newPlayer];
    }

    onUpdateTeam({
      ...selectedTeam,
      players: updatedPlayers
    });

    // Reset player form
    setEditingPlayerId(null);
    setPlayerName('');
    setPlayerRating(80);
    setPlayerGoals(0);
    setPlayerAssists(0);
    setPlayerGoalsConceded(0);
    setPlayerFitness(100);
    setPlayerInjured(false);
    setPlayerSuspended(false);
    setPlayerIsStarter(true);
    setPlayerSaveRatio(75);
    setPlayerShotConversion(30);
    setPlayerRecoveryRate(70);
    setPlayerInjuryProne(20);
    setPlayerConsecutiveMatches(0);
  };

  // Delete Player
  const handleDeletePlayer = (playerId: string) => {
    const filtered = selectedTeam.players.filter(p => p.id !== playerId);
    onUpdateTeam({
      ...selectedTeam,
      players: filtered
    });
  };

  // Toggle starting status
  const handleToggleStarter = (playerId: string) => {
    const updatedPlayers = selectedTeam.players.map(p => {
      if (p.id === playerId) {
        return { ...p, isStarter: !p.isStarter };
      }
      return p;
    });
    onUpdateTeam({
      ...selectedTeam,
      players: updatedPlayers
    });
  };

  // Add Recent News (Bajas, injuries, physical reports)
  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNews.trim()) return;

    onUpdateTeam({
      ...selectedTeam,
      recentNews: [newNews.trim(), ...selectedTeam.recentNews]
    });
    setNewNews('');
  };

  // Delete Recent News
  const handleDeleteNews = (indexToDelete: number) => {
    const filteredNews = selectedTeam.recentNews.filter((_, i) => i !== indexToDelete);
    onUpdateTeam({
      ...selectedTeam,
      recentNews: filteredNews
    });
  };

  // Add past match manually (feeds goals for, goals against, wins/draws/losses)
  const handleAddPastMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pastOpponent.trim()) return;

    const ourScore = Number(pastOurScore);
    const opponentScore = Number(pastOpponentScore);
    let result: 'W' | 'D' | 'L' = 'D';

    if (ourScore > opponentScore) result = 'W';
    else if (ourScore < opponentScore) result = 'L';

    const newMatch: MatchRecord = {
      id: `m-hist-${Date.now()}`,
      opponentFifaPoints: Number(pastOpponentFifaPoints) || 1500,
      opponentName: pastOpponent.trim(),
      ourScore,
      opponentScore,
      result
    };

    onUpdateTeam({
      ...selectedTeam,
      matchesPlayed: (selectedTeam.matchesPlayed || 0) + 1,
      goalsFor: (selectedTeam.goalsFor || 0) + ourScore,
      goalsAgainst: (selectedTeam.goalsAgainst || 0) + opponentScore,
      wins: (selectedTeam.wins || 0) + (result === 'W' ? 1 : 0),
      draws: (selectedTeam.draws || 0) + (result === 'D' ? 1 : 0),
      losses: (selectedTeam.losses || 0) + (result === 'L' ? 1 : 0),
      matchHistory: [newMatch, ...selectedTeam.matchHistory]
    });

    // Reset match form
    setPastOpponent('');
    setPastOurScore(0);
    setPastOpponentScore(0);
    setPastOpponentFifaPoints(1500);
  };

  // Update Administrative Metadata (Stadium, Coach, Description, Ratings, FIFA Points, Tactics, Recent matches)
  const handleUpdateMeta = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateTeam({
      ...selectedTeam,
      stadium: stadium.trim(),
      coach: coach.trim(),
      description: desc.trim(),
      attackRating: Number(attackRating),
      defenseRating: Number(defenseRating),
      fifaRankingPoints: Number(fifaRankingPoints),
      tacticalStyle: tacticalStyle,
      recentForm: recentForm,
      recentGoalsScored: Number(recentGoalsScored),
      recentGoalsConceded: Number(recentGoalsConceded),
      recentForm12: recentForm,
      recentGoalsScored12: Number(recentGoalsScored),
      recentGoalsConceded12: Number(recentGoalsConceded),
      matchHistory: editMatchHistory
    });
    alert('¡Datos del club actualizados exitosamente!');
  };

  // Prepare chart data: match history (reversing to show chronologically from past to present)
  const chartData = [...selectedTeam.matchHistory]
    .reverse()
    .slice(-8) // Take last 8 matches
    .map((match, idx) => ({
      name: `Part ${idx + 1}`,
      goles_favor: match.ourScore,
      goles_contra: match.opponentScore,
      rival: match.opponentName,
      resultado: match.result
    }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* 1. Sidebar - Selector de Equipos */}
      <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-fit">
        <h3 className="text-sm font-semibold text-slate-400 mb-3 px-2">Listado de Equipos</h3>
        <div className="space-y-1 max-h-[400px] overflow-y-auto pr-1">
          {teams.map(t => (
            <button
              key={t.id}
              onClick={() => {
                setSelectedTeamId(t.id);
                setEditingPlayerId(null);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between transition-all ${
                selectedTeamId === t.id 
                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                  : 'hover:bg-slate-800/50 text-slate-300 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <img 
                  src={t.logoUrl} 
                  alt={t.name} 
                  className="w-7 h-7 rounded-full object-cover border border-slate-800"
                  referrerPolicy="no-referrer"
                />
                <span className="text-sm font-medium truncate max-w-[120px]">{t.name}</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-55" />
            </button>
          ))}
        </div>

        <div className="border-t border-slate-800 mt-4 pt-4 px-2">
          <button
            onClick={() => {
              if (confirm(`¿Estás seguro de que deseas eliminar a ${selectedTeam.name} de la base de datos?`)) {
                onDeleteTeam(selectedTeam.id);
                setSelectedTeamId(teams[0]?.id || '');
              }
            }}
            className="w-full text-center py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            Eliminar Equipo
          </button>
        </div>
      </div>

      {/* 2. Main Area - Información Detallada del Equipo */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Cabecera del Equipo Seleccionado */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
          
          <div className="flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src={selectedTeam.logoUrl} 
                alt={selectedTeam.name} 
                className="w-16 h-16 rounded-full object-cover border-2 border-slate-700 p-0.5"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-slate-100">{selectedTeam.name}</h2>
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-xs font-mono">ID: {selectedTeam.id.slice(5, 12)}</span>
                </div>
                <p className="text-sm text-slate-400 mt-0.5">Estadio: <span className="text-slate-300">{selectedTeam.stadium || 'No especificado'}</span> | Entrenador: <span className="text-slate-300">{selectedTeam.coach || 'No especificado'}</span></p>
                <p className="text-xs text-slate-500 mt-1 italic max-w-xl">{selectedTeam.description}</p>
              </div>
            </div>
            
            {/* Medallones de Rendimiento Estadístico */}
            <div className="grid grid-cols-3 gap-2 bg-slate-950 p-3 rounded-lg border border-slate-800 text-center w-full md:w-auto">
              <div>
                <div className="text-xs text-slate-500">PJ</div>
                <div className="text-base font-bold text-slate-200">{selectedTeam.matchesPlayed}</div>
              </div>
              <div className="border-x border-slate-800 px-3">
                <div className="text-xs text-emerald-500 font-medium">PG</div>
                <div className="text-base font-bold text-emerald-400">{selectedTeam.wins}</div>
              </div>
              <div className="px-2">
                <div className="text-xs text-slate-500">Racha</div>
                <div className="flex justify-center gap-0.5 mt-1">
                  {selectedTeam.matchHistory.slice(0, 3).map((m, i) => (
                    <span 
                      key={i} 
                      className={`w-3.5 h-3.5 rounded-full text-[9px] font-bold flex items-center justify-center text-slate-950 ${
                        m.result === 'W' ? 'bg-emerald-400' : m.result === 'D' ? 'bg-amber-400' : 'bg-red-400'
                      }`}
                    >
                      {m.result}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rendimiento Reciente (Últimos 12 Partidos) */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Rendimiento de los Últimos 12 Partidos</h3>
              <p className="text-xs text-slate-500">Métricas clave e historial reciente del club para la predicción de IA</p>
            </div>
            <div className="flex flex-wrap gap-1 bg-slate-950 p-1.5 rounded-lg border border-slate-800/80 max-w-full">
              {(selectedTeam.recentForm12 || selectedTeam.recentForm || ['W', 'W', 'D', 'L', 'W', 'W', 'D', 'L', 'W', 'W', 'D', 'L']).map((res, i) => (
                <span 
                  key={i} 
                  className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-black font-mono border ${
                    res === 'W' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : res === 'D'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      : 'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}
                  title={res === 'W' ? 'Victoria' : res === 'D' ? 'Empate' : 'Derrota'}
                >
                  {res}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg flex flex-col justify-between">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Goles a Favor</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xl font-bold text-emerald-400 font-mono">{selectedTeam.recentGoalsScored12 ?? selectedTeam.recentGoalsScored ?? 24}</span>
                <span className="text-xs text-slate-400 font-semibold">Total (12p)</span>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg flex flex-col justify-between">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Media Goles Favor</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xl font-bold text-emerald-400 font-mono">{(((selectedTeam.recentGoalsScored12 ?? selectedTeam.recentGoalsScored ?? 24) / 12)).toFixed(1)}</span>
                <span className="text-xs text-slate-400 font-medium">/ partido</span>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg flex flex-col justify-between">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Goles en Contra</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xl font-bold text-red-400 font-mono">{selectedTeam.recentGoalsConceded12 ?? selectedTeam.recentGoalsConceded ?? 14}</span>
                <span className="text-xs text-slate-400 font-semibold">Total (12p)</span>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg flex flex-col justify-between">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Media Goles Contra</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xl font-bold text-red-400 font-mono">{(((selectedTeam.recentGoalsConceded12 ?? selectedTeam.recentGoalsConceded ?? 14) / 12)).toFixed(1)}</span>
                <span className="text-xs text-slate-400 font-medium">/ partido</span>
              </div>
            </div>
          </div>

          {/* Historial de Marcadores de los últimos 12 partidos */}
          {selectedTeam.matchHistory && selectedTeam.matchHistory.length > 0 && (
            <div className="border-t border-slate-850 pt-4 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Historial de Marcadores Exactos (12 Partidos)</span>
              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
                {selectedTeam.matchHistory.slice(0, 12).map((m, idx) => (
                  <div 
                    key={m.id || idx}
                    className={`p-2 rounded-lg text-center font-mono font-bold text-xs border flex flex-col justify-center gap-0.5 ${
                      m.result === 'W' 
                        ? 'bg-emerald-500/5 text-emerald-400 border-emerald-500/10' 
                        : m.result === 'D' 
                        ? 'bg-amber-500/5 text-amber-400 border-amber-500/10' 
                        : 'bg-red-500/5 text-red-400 border-red-500/10'
                    }`}
                    title={`vs ${m.opponentName} (Ranking FIFA: ${m.opponentFifaPoints || 1500})`}
                  >
                    <span className="text-[9px] text-slate-500 uppercase font-sans tracking-wide block truncate">{m.opponentName}</span>
                    <span className="text-sm">{m.ourScore}-{m.opponentScore}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bento de Estadísticas y Gráficos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card: Metricas de Goles */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-slate-300">Rendimiento de Goles</h4>
              <Award className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Goles a Favor</span>
                  <span className="font-semibold text-emerald-400">{selectedTeam.goalsFor}</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(100, (selectedTeam.goalsFor / 60) * 100)}%` }} />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Goles en Contra</span>
                  <span className="font-semibold text-red-400">{selectedTeam.goalsAgainst}</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full rounded-full" style={{ width: `${Math.min(100, (selectedTeam.goalsAgainst / 60) * 100)}%` }} />
                </div>
              </div>
            </div>
            <div className="border-t border-slate-800/80 mt-4 pt-3 text-center">
              <div className="text-xs text-slate-500">Diferencia de Goles</div>
              <div className={`text-lg font-bold ${(selectedTeam.goalsFor - selectedTeam.goalsAgainst) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {(selectedTeam.goalsFor - selectedTeam.goalsAgainst) > 0 ? '+' : ''}{selectedTeam.goalsFor - selectedTeam.goalsAgainst}
              </div>
            </div>
          </div>

          {/* Card: Gráfico Detallado de Rendimiento Histórico (2 columnas en md) */}
          <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-slate-300">Gráfico de Rendimiento Histórico</h4>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full">Últimos partidos</span>
            </div>
            <div className="h-44 w-full text-slate-200">
              {chartData.length === 0 ? (
                <div className="h-full flex items-center justify-center text-xs text-slate-500">Agrega partidos abajo para visualizar la gráfica.</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorGF" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorGC" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f1f5f9', fontSize: '11px' }}
                      labelFormatter={(label) => `Histórico: ${label}`}
                    />
                    <Legend iconSize={8} fontSize={10} wrapperStyle={{ fontSize: '10px', paddingTop: '5px' }} />
                    <Area type="monotone" name="Goles a Favor" dataKey="goles_favor" stroke="#10b981" fillOpacity={1} fill="url(#colorGF)" strokeWidth={2} />
                    <Area type="monotone" name="Goles en Contra" dataKey="goles_contra" stroke="#ef4444" fillOpacity={1} fill="url(#colorGC)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        {/* Alimentación Manual: Lesiones, Noticias de última hora y Partidos pasados */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Formulario 1: Agregar Partidos Pasados (alimentar datos manuales) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Alimentar Historial (Partidos Jugados)</span>
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Registra un partido anterior para calibrar la IA. Esto actualizará los goles, los partidos totales y la gráfica de rendimiento.
            </p>

            <form onSubmit={handleAddPastMatch} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">Rival / Oponente</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Chelsea, Juventus..."
                    value={pastOpponent}
                    onChange={(e) => setPastOpponent(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">Ranking FIFA del Rival</label>
                  <input
                    type="number"
                    min="100"
                    max="3000"
                    required
                    value={pastOpponentFifaPoints}
                    onChange={(e) => setPastOpponentFifaPoints(Math.max(100, Math.min(3000, parseInt(e.target.value) || 1500)))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">Goles de {selectedTeam.name}</label>
                  <input
                    type="number"
                    min="0"
                    value={pastOurScore}
                    onChange={(e) => setPastOurScore(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">Goles del Oponente</label>
                  <input
                    type="number"
                    min="0"
                    value={pastOpponentScore}
                    onChange={(e) => setPastOpponentScore(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold rounded-lg text-xs transition-colors cursor-pointer"
              >
                Registrar Partido Histórico
              </button>
            </form>
          </div>

          {/* Formulario 2: Noticias de Últimas 24h y Bajas (lesiones/sanciones) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-emerald-400" />
                <span>Lesiones, Sanciones y Noticias (Últimas 24 Horas)</span>
              </h4>
              <p className="text-xs text-slate-400 mb-4">
                Agrega incidentes de vestuario, bajas de jugadores, fatiga o noticias de última hora para que la IA los evalúe tácticamente antes de simular.
              </p>

              <form onSubmit={handleAddNews} className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="Ej. Sanción de última hora al defensa estrella."
                  value={newNews}
                  onChange={(e) => setNewNews(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  Agregar
                </button>
              </form>
            </div>

            <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
              {selectedTeam.recentNews && selectedTeam.recentNews.length > 0 ? (
                selectedTeam.recentNews.map((news, idx) => (
                  <div key={idx} className="p-2 bg-slate-950 border border-slate-850 rounded-lg flex justify-between items-start gap-2">
                    <span className="text-[11px] text-slate-300 leading-normal">{news}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteNews(idx)}
                      className="text-red-400 hover:text-red-300 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-xs text-slate-500">Sin noticias de bajas o sanciones reportadas recientemente.</div>
              )}
            </div>
          </div>
        </div>

        {/* Formulario 3: Datos Administrativos y Tácticos del Club */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <h4 className="text-sm font-semibold text-slate-300">Editar Datos y Estrategia del Club</h4>
          <form onSubmit={handleUpdateMeta} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Estadio Sede</label>
                <input
                  type="text"
                  value={stadium}
                  onChange={(e) => setStadium(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Director Técnico (Mánager)</label>
                <input
                  type="text"
                  value={coach}
                  onChange={(e) => setCoach(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Estilo Táctico Principal</label>
                <select
                  value={tacticalStyle}
                  onChange={(e) => setTacticalStyle(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                >
                  <option value="Posesión">Posesión de Balón</option>
                  <option value="Contraataque">Contraataque Veloz</option>
                  <option value="Defensivo">Defensivo (Autobús)</option>
                </select>
              </div>
            </div>

             <div className="border-t border-b border-slate-800/50 py-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Historial Reciente (Últimos 12 Partidos)</h5>
                <span className="text-[9px] text-slate-500 font-medium">Goles a favor, en contra y racha de partidos</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Goles a Favor</label>
                    <span className="text-[9px] text-emerald-400 font-semibold font-mono bg-emerald-500/5 px-1 py-0.5 rounded border border-emerald-500/10">Media: {(recentGoalsScored / 12).toFixed(1)}/p</span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    value={recentGoalsScored}
                    onChange={(e) => setRecentGoalsScored(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-semibold"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Goles en Contra</label>
                    <span className="text-[9px] text-red-400 font-semibold font-mono bg-red-500/5 px-1 py-0.5 rounded border border-red-500/10">Media: {(recentGoalsConceded / 12).toFixed(1)}/p</span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    value={recentGoalsConceded}
                    onChange={(e) => setRecentGoalsConceded(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Racha (12 part., click p/ rotar)</label>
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
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/25' 
                            : result === 'D'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/25'
                            : 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/25'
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

            {/* Editor de Historial de Marcadores Exactos */}
            <div className="border-t border-b border-slate-800/50 py-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Historial de Marcadores Exactos (Editar Nombres y Marcadores)</h5>
                <span className="text-[9px] text-emerald-400 font-medium">Se recalculan los goles y la racha automáticamente al editar</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
                {editMatchHistory.map((m, idx) => (
                  <div key={m.id || idx} className="p-2.5 bg-slate-950 border border-slate-850 rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Partido {idx + 1}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold ${
                        m.result === 'W' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : m.result === 'D'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-red-500/10 text-red-400 border border-red-500/20'
                      }`}>
                        {m.result === 'W' ? 'Victoria' : m.result === 'D' ? 'Empate' : 'Derrota'}
                      </span>
                    </div>
                    
                    <div className="space-y-1.5">
                      <div>
                        <label className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Rival (Nombre)</label>
                        <input
                          type="text"
                          value={m.opponentName}
                          onChange={(e) => handleUpdateMatchHistoryItem(idx, 'opponentName', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-semibold"
                          placeholder="Rival"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Gol Club</label>
                          <input
                            type="number"
                            min="0"
                            value={m.ourScore}
                            onChange={(e) => handleUpdateMatchHistoryItem(idx, 'ourScore', Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-bold text-center"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Gol Rival</label>
                          <input
                            type="number"
                            min="0"
                            value={m.opponentScore}
                            onChange={(e) => handleUpdateMatchHistoryItem(idx, 'opponentScore', Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-bold text-center"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Puntos FIFA Rival</label>
                        <input
                          type="number"
                          min="100"
                          max="3000"
                          value={m.opponentFifaPoints || 1500}
                          onChange={(e) => handleUpdateMatchHistoryItem(idx, 'opponentFifaPoints', Math.max(100, Math.min(3000, parseInt(e.target.value) || 1500)))}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-bold text-center"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Rating Ataque Base (10-100)</label>
                <input
                  type="number"
                  min="10"
                  max="100"
                  value={attackRating}
                  onChange={(e) => setAttackRating(Math.max(10, Math.min(100, parseInt(e.target.value) || 0)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Rating Defensa Base (10-100)</label>
                <input
                  type="number"
                  min="10"
                  max="100"
                  value={defenseRating}
                  onChange={(e) => setDefenseRating(Math.max(10, Math.min(100, parseInt(e.target.value) || 0)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Ranking FIFA (Puntos)</label>
                <input
                  type="number"
                  min="100"
                  max="3000"
                  value={fifaRankingPoints}
                  onChange={(e) => setFifaRankingPoints(Math.max(100, Math.min(3000, parseInt(e.target.value) || 1500)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-semibold"
                />
              </div>
              <button
                type="submit"
                className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-sm hover:border-slate-600"
              >
                Guardar Cambios Club
              </button>
            </div>
          </form>
        </div>

        {/* 3. Plantilla de Jugadores y Estadísticas Individuales */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Plantilla y Estadísticas de Jugadores ({selectedTeam.players.length})</span>
            </h3>
            <span className="text-xs text-slate-500">Maneja habilidades, forma física y bajas</span>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            {/* Formulario de Alta / Edición de Jugadores */}
            <div className="xl:col-span-1 bg-slate-950 border border-slate-850 p-4 rounded-xl h-fit">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wide mb-3">
                {editingPlayerId ? 'Editar Jugador Seleccionado' : 'Añadir Nuevo Jugador'}
              </h4>
              <form onSubmit={handleSavePlayer} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Vinicius Jr, Robert Lewandowski"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-400 mb-1">Posición</label>
                    <select
                      value={playerPosition}
                      onChange={(e) => setPlayerPosition(e.target.value as any)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Portero">Portero</option>
                      <option value="Defensa">Defensa</option>
                      <option value="Mediocampista">Mediocampista</option>
                      <option value="Delantero">Delantero</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Dorsal / Número</label>
                    <input
                      type="number"
                      min="1"
                      max="99"
                      value={playerNumber}
                      onChange={(e) => setPlayerNumber(parseInt(e.target.value) || 1)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-slate-400 mb-1">Habilidad (1-100)</label>
                    <input
                      type="number"
                      min="10"
                      max="100"
                      value={playerRating}
                      onChange={(e) => setPlayerRating(parseInt(e.target.value) || 50)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Goles anotados</label>
                    <input
                      type="number"
                      min="0"
                      value={playerGoals}
                      onChange={(e) => setPlayerGoals(parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Asistencias</label>
                    <input
                      type="number"
                      min="0"
                      value={playerAssists}
                      onChange={(e) => setPlayerAssists(parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {playerPosition === 'Portero' && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-400 mb-1">Goles en contra</label>
                      <input
                        type="number"
                        min="0"
                        value={playerGoalsConceded}
                        onChange={(e) => setPlayerGoalsConceded(parseInt(e.target.value) || 0)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">Efectividad Atajadas (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={playerSaveRatio}
                        onChange={(e) => setPlayerSaveRatio(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                      />
                    </div>
                  </div>
                )}

                {playerPosition === 'Delantero' && (
                  <div>
                    <label className="block text-slate-400 mb-1">Conversión de Tiros (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={playerShotConversion}
                      onChange={(e) => setPlayerShotConversion(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                )}

                {(playerPosition === 'Defensa' || playerPosition === 'Mediocampista') && (
                  <div>
                    <label className="block text-slate-400 mb-1">Efectividad Recuperación (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={playerRecoveryRate}
                      onChange={(e) => setPlayerRecoveryRate(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-400 mb-1">Propensión Lesiones (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={playerInjuryProne}
                      onChange={(e) => setPlayerInjuryProne(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Partidos Seguidos Jugados</label>
                    <input
                      type="number"
                      min="0"
                      value={playerConsecutiveMatches}
                      onChange={(e) => setPlayerConsecutiveMatches(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Estado Físico / Condición: {playerFitness}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={playerFitness}
                    onChange={(e) => setPlayerFitness(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>

                 <div className="grid grid-cols-3 gap-1 bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <label className="flex items-center gap-1 text-[11px] text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={playerIsStarter}
                      onChange={(e) => setPlayerIsStarter(e.target.checked)}
                      className="accent-emerald-500 font-semibold"
                    />
                    <span>Titular</span>
                  </label>
                  <label className="flex items-center gap-1 text-[11px] text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={playerInjured}
                      onChange={(e) => setPlayerInjured(e.target.checked)}
                      className="accent-emerald-500"
                    />
                    <span>Lesion</span>
                  </label>
                  <label className="flex items-center gap-1 text-[11px] text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={playerSuspended}
                      onChange={(e) => setPlayerSuspended(e.target.checked)}
                      className="accent-emerald-500"
                    />
                    <span>Sancion</span>
                  </label>
                </div>

                <div className="flex gap-2 pt-1">
                  {editingPlayerId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPlayerId(null);
                        setPlayerName('');
                      }}
                      className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-semibold transition-colors"
                    >
                      Cancelar
                    </button>
                  )}
                  <button
                    type="submit"
                    className="flex-1 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{editingPlayerId ? 'Guardar' : 'Añadir'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Tabla / Listado de Jugadores */}
            <div className="xl:col-span-2 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 font-semibold">
                    <th className="pb-2">Nº</th>
                    <th className="pb-2">Jugador</th>
                    <th className="pb-2">Posición</th>
                    <th className="pb-2 text-center">Rating</th>
                    <th className="pb-2 text-center">Goles</th>
                    <th className="pb-2 text-center">Asist.</th>
                    <th className="pb-2 text-center">Estado</th>
                    <th className="pb-2 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {/* Once Titulares */}
                  <tr className="bg-emerald-500/5 text-emerald-400 border-t border-b border-emerald-500/10">
                    <td colSpan={8} className="py-2 px-3 font-semibold text-xs tracking-wide">
                      ONCE TITULARES ({selectedTeam.players.filter(p => p.isStarter).length} / 11)
                    </td>
                  </tr>
                  {selectedTeam.players.filter(p => p.isStarter).map(p => (
                    <tr key={p.id} className="text-slate-300 hover:bg-slate-800/20">
                      <td className="py-2.5 font-mono text-slate-500 pl-3">{p.number}</td>
                      <td className="py-2.5 font-medium text-slate-200">
                        <div>{p.name}</div>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          <span className="text-[9px] bg-emerald-500/15 text-emerald-400 px-1 py-0.2 rounded border border-emerald-500/20 font-semibold uppercase">Titular</span>
                          {p.isInjured && <span className="text-[9px] bg-red-500/10 text-red-400 px-1 py-0.2 rounded border border-red-500/10">Lesión</span>}
                          {p.isSuspended && <span className="text-[9px] bg-yellow-500/10 text-yellow-400 px-1 py-0.2 rounded border border-yellow-500/10">Sanción</span>}
                          {p.position === 'Portero' && p.goalsConceded !== undefined && (
                            <span className="text-[9px] bg-sky-500/10 text-sky-400 px-1.5 py-0.2 rounded border border-sky-500/15 font-semibold">
                              GC: {p.goalsConceded}
                            </span>
                          )}
                          {p.position === 'Portero' && p.saveRatio !== undefined && (
                            <span className="text-[9px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.2 rounded border border-indigo-500/15 font-semibold font-mono">
                              Atajadas: {p.saveRatio}%
                            </span>
                          )}
                          {p.position === 'Delantero' && p.shotConversion !== undefined && (
                            <span className="text-[9px] bg-amber-500/10 text-amber-400 px-1.5 py-0.2 rounded border border-amber-500/15 font-semibold font-mono">
                              Conversión: {p.shotConversion}%
                            </span>
                          )}
                          {(p.position === 'Defensa' || p.position === 'Mediocampista') && p.recoveryRate !== undefined && (
                            <span className="text-[9px] bg-purple-500/10 text-purple-400 px-1.5 py-0.2 rounded border border-purple-500/15 font-semibold font-mono">
                              Recuperaciones: {p.recoveryRate}%
                            </span>
                          )}
                          {p.consecutiveMatches !== undefined && p.consecutiveMatches > 0 && (
                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-500/15 font-mono">
                              Racha part: {p.consecutiveMatches}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-2.5 text-slate-400">{p.position}</td>
                      <td className="py-2.5 text-center font-bold">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                          p.rating >= 88 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' :
                          p.rating >= 80 ? 'bg-blue-500/10 text-blue-400 border border-blue-500/10' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          {p.rating}
                        </span>
                      </td>
                      <td className="py-2.5 text-center font-mono">{p.goals}</td>
                      <td className="py-2.5 text-center font-mono">{p.assists || 0}</td>
                      <td className="py-2.5 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Activity className={`w-3.5 h-3.5 ${p.fitness >= 90 ? 'text-emerald-500' : p.fitness >= 70 ? 'text-yellow-500' : 'text-red-500'}`} />
                          <span className="text-[10px] text-slate-400">{p.fitness}%</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-right">
                        <div className="flex justify-end gap-1.5 pr-1">
                          <button
                            onClick={() => handleToggleStarter(p.id)}
                            className="px-2 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 rounded text-[10px] font-semibold transition-colors cursor-pointer"
                            title="Hacer Suplente"
                          >
                            Suplente
                          </button>
                          <button
                            onClick={() => handleEditPlayer(p)}
                            className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[10px] font-semibold transition-colors cursor-pointer"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`¿Eliminar a ${p.name}?`)) {
                                handleDeletePlayer(p.id);
                              }
                            }}
                            className="p-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {/* Suplentes */}
                  <tr className="bg-amber-500/5 text-amber-400 border-t border-b border-amber-500/10">
                    <td colSpan={8} className="py-2 px-3 font-semibold text-xs tracking-wide">
                      SUPLENTES ({selectedTeam.players.filter(p => !p.isStarter).length})
                    </td>
                  </tr>
                  {selectedTeam.players.filter(p => !p.isStarter).map(p => (
                    <tr key={p.id} className="text-slate-300 hover:bg-slate-800/20">
                      <td className="py-2.5 font-mono text-slate-500 pl-3">{p.number}</td>
                      <td className="py-2.5 font-medium text-slate-200">
                        <div>{p.name}</div>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          <span className="text-[9px] bg-amber-500/15 text-amber-400 px-1 py-0.2 rounded border border-amber-500/20 font-semibold uppercase">Suplente</span>
                          {p.isInjured && <span className="text-[9px] bg-red-500/10 text-red-400 px-1 py-0.2 rounded border border-red-500/10">Lesión</span>}
                          {p.isSuspended && <span className="text-[9px] bg-yellow-500/10 text-yellow-400 px-1 py-0.2 rounded border border-yellow-500/10">Sanción</span>}
                          {p.position === 'Portero' && p.goalsConceded !== undefined && (
                            <span className="text-[9px] bg-sky-500/10 text-sky-400 px-1.5 py-0.2 rounded border border-sky-500/15 font-semibold">
                              GC: {p.goalsConceded}
                            </span>
                          )}
                          {p.position === 'Portero' && p.saveRatio !== undefined && (
                            <span className="text-[9px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.2 rounded border border-indigo-500/15 font-semibold font-mono">
                              Atajadas: {p.saveRatio}%
                            </span>
                          )}
                          {p.position === 'Delantero' && p.shotConversion !== undefined && (
                            <span className="text-[9px] bg-amber-500/10 text-amber-400 px-1.5 py-0.2 rounded border border-amber-500/15 font-semibold font-mono">
                              Conversión: {p.shotConversion}%
                            </span>
                          )}
                          {(p.position === 'Defensa' || p.position === 'Mediocampista') && p.recoveryRate !== undefined && (
                            <span className="text-[9px] bg-purple-500/10 text-purple-400 px-1.5 py-0.2 rounded border border-purple-500/15 font-semibold font-mono">
                              Recuperaciones: {p.recoveryRate}%
                            </span>
                          )}
                          {p.consecutiveMatches !== undefined && p.consecutiveMatches > 0 && (
                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-500/15 font-mono">
                              Racha part: {p.consecutiveMatches}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-2.5 text-slate-400">{p.position}</td>
                      <td className="py-2.5 text-center font-bold">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                          p.rating >= 88 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' :
                          p.rating >= 80 ? 'bg-blue-500/10 text-blue-400 border border-blue-500/10' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          {p.rating}
                        </span>
                      </td>
                      <td className="py-2.5 text-center font-mono">{p.goals}</td>
                      <td className="py-2.5 text-center font-mono">{p.assists || 0}</td>
                      <td className="py-2.5 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Activity className={`w-3.5 h-3.5 ${p.fitness >= 90 ? 'text-emerald-500' : p.fitness >= 70 ? 'text-yellow-500' : 'text-red-500'}`} />
                          <span className="text-[10px] text-slate-400">{p.fitness}%</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-right">
                        <div className="flex justify-end gap-1.5 pr-1">
                          <button
                            onClick={() => handleToggleStarter(p.id)}
                            className="px-2 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded text-[10px] font-semibold transition-colors cursor-pointer"
                            title="Hacer Titular"
                          >
                            Titular
                          </button>
                          <button
                            onClick={() => handleEditPlayer(p)}
                            className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[10px] font-semibold transition-colors cursor-pointer"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`¿Eliminar a ${p.name}?`)) {
                                handleDeletePlayer(p.id);
                              }
                            }}
                            className="p-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
