import React, { useState } from 'react';
import { Team, Tournament, TournamentMatch } from '../types';
import { 
  Trophy, Shield, HelpCircle, CheckSquare, Square, 
  ArrowRight, Award, Zap, RefreshCw, Star, Info,
  Settings, X, Edit2
} from 'lucide-react';

interface TournamentSimulatorProps {
  teams: Team[];
  onUpdateTeam?: (team: Team) => void;
}

export default function TournamentSimulator({ teams, onUpdateTeam }: TournamentSimulatorProps) {
  const [selectedTeamIds, setSelectedTeamIds] = useState<string[]>(teams.slice(0, 4).map(t => t.id));
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [simulationLog, setSimulationLog] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'crear' | 'bracket'>('crear');
  
  // Custom editing states
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [isEditingMatchups, setIsEditingMatchups] = useState<boolean>(false);
  const [tempMatches, setTempMatches] = useState<TournamentMatch[]>([]);

  // Toggle team selection
  const handleToggleTeam = (id: string) => {
    setSelectedTeamIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Select all or clear
  const handleSelectAll = () => {
    if (selectedTeamIds.length === teams.length) {
      setSelectedTeamIds([]);
    } else {
      setSelectedTeamIds(teams.map(t => t.id));
    }
  };

  // Helper to run a quick local Poisson simulation for a single bracket match
  const simulateSingleMatch = (home: Team, away: Team): { homeScore: number, awayScore: number, penaltiesWinnerId?: string } => {
    // Expected goal calculation
    const homeForm = home.wins / (home.matchesPlayed || 1);
    const awayForm = away.wins / (away.matchesPlayed || 1);

    const homeAvg = home.goalsFor / (home.matchesPlayed || 1);
    const awayAvg = away.goalsFor / (away.matchesPlayed || 1);

    let homeLambda = (homeAvg * 1.1) + (homeForm * 0.5);
    let awayLambda = (awayAvg * 0.9) + (awayForm * 0.5);

    // Poisson random generator
    const poissonRandom = (lambda: number): number => {
      const L = Math.exp(-lambda);
      let k = 0;
      let p = 1;
      do {
        k++;
        p *= Math.random();
      } while (p > L && k < 12);
      return k - 1;
    };

    let homeScore = poissonRandom(Math.max(0.5, homeLambda));
    let awayScore = poissonRandom(Math.max(0.5, awayLambda));

    // In bracket tournaments, we can't have draws! If draw, simulate a quick penalty shootout
    let penaltiesWinnerId: string | undefined = undefined;
    if (homeScore === awayScore) {
      // Pick randomly with slight bias based on goalkeeper or overall player rating average
      const homeAvgRating = home.players.reduce((sum, p) => sum + p.rating, 0) / home.players.length;
      const awayAvgRating = away.players.reduce((sum, p) => sum + p.rating, 0) / away.players.length;

      const homePenBonus = homeAvgRating > awayAvgRating ? 0.55 : 0.45;
      penaltiesWinnerId = Math.random() < homePenBonus ? home.id : away.id;
    }

    return { homeScore, awayScore, penaltiesWinnerId };
  };

  // Initialize Tournament
  const handleCreateTournament = () => {
    const size = selectedTeamIds.length;
    if (size !== 4 && size !== 8 && size !== 16 && size !== 32) {
      alert("Para crear un torneo knockout equilibrado, debes seleccionar exactamente 4, 8, 16 o 32 equipos.");
      return;
    }

    const tournamentTeams = teams.filter(t => selectedTeamIds.includes(t.id));
    
    // Shuffle teams for random bracket matchups
    const shuffledTeams = [...tournamentTeams].sort(() => Math.random() - 0.5);
    const matches: TournamentMatch[] = [];

    let currentStage = "";
    if (size === 32) {
      currentStage = "Dieciseisavos de final";
      // Generate 16 matches for Dieciseisavos
      for (let i = 0; i < 16; i++) {
        matches.push({
          id: `tmatch-d16-${i + 1}`,
          homeTeamId: shuffledTeams[i * 2].id,
          awayTeamId: shuffledTeams[i * 2 + 1].id,
          isCompleted: false,
          stage: "Dieciseisavos de final"
        });
      }
    } else if (size === 16) {
      currentStage = "Octavos de final";
      // Generate 8 matches for Octavos
      for (let i = 0; i < 8; i++) {
        matches.push({
          id: `tmatch-of-${i + 1}`,
          homeTeamId: shuffledTeams[i * 2].id,
          awayTeamId: shuffledTeams[i * 2 + 1].id,
          isCompleted: false,
          stage: "Octavos de final"
        });
      }
    } else if (size === 8) {
      currentStage = "Cuartos de final";
      // Generate 4 matches for Quarterfinals
      for (let i = 0; i < 4; i++) {
        matches.push({
          id: `tmatch-qf-${i + 1}`,
          homeTeamId: shuffledTeams[i * 2].id,
          awayTeamId: shuffledTeams[i * 2 + 1].id,
          isCompleted: false,
          stage: "Cuartos de final"
        });
      }
    } else {
      currentStage = "Semifinal";
      // Generate 2 matches for Semifinals
      for (let i = 0; i < 2; i++) {
        matches.push({
          id: `tmatch-sf-${i + 1}`,
          homeTeamId: shuffledTeams[i * 2].id,
          awayTeamId: shuffledTeams[i * 2 + 1].id,
          isCompleted: false,
          stage: "Semifinal"
        });
      }
    }

    setTournament({
      id: `tour-${Date.now()}`,
      name: `Torneo Copa de Campeones IA`,
      teams: tournamentTeams,
      matches,
      currentStage
    });

    setSimulationLog([`¡Torneo creado! Etapa inicial: ${currentStage}`]);
    setActiveTab('bracket');
  };

  // Simulate Current Stage Matches
  const handleSimulateStage = () => {
    if (!tournament) return;

    const currentMatches = tournament.matches.filter(m => m.stage === tournament.currentStage && !m.isCompleted);
    if (currentMatches.length === 0) return;

    const updatedMatches = [...tournament.matches];
    const stageWinners: string[] = [];
    const logs: string[] = [];

    currentMatches.forEach(match => {
      const home = tournament.teams.find(t => t.id === match.homeTeamId)!;
      const away = tournament.teams.find(t => t.id === match.awayTeamId)!;

      const { homeScore, awayScore, penaltiesWinnerId } = simulateSingleMatch(home, away);
      let winnerId = "";

      let logMsg = `[${match.stage}] ${home.name} ${homeScore} - ${awayScore} ${away.name}`;
      if (penaltiesWinnerId) {
        winnerId = penaltiesWinnerId;
        const penaltiesWinnerName = winnerId === home.id ? home.name : away.name;
        logMsg += ` (Definición por Penales: Avanza ${penaltiesWinnerName})`;
      } else {
        winnerId = homeScore > awayScore ? home.id : away.id;
      }

      logs.push(logMsg);
      stageWinners.push(winnerId);

      // Update match object in our array
      const matchIdx = updatedMatches.findIndex(m => m.id === match.id);
      updatedMatches[matchIdx] = {
        ...match,
        homeScore,
        awayScore,
        winnerId,
        isCompleted: true
      };
    });

    // Advance to next stage or crown winner
    let nextStage = "";
    let winnerId: string | undefined = undefined;

    if (tournament.currentStage === "Dieciseisavos de final") {
      nextStage = "Octavos de final";
      // Generate 8 matches for Octavos from 16 winners
      for (let i = 0; i < 8; i++) {
        updatedMatches.push({
          id: `tmatch-of-${i + 1}`,
          homeTeamId: stageWinners[i * 2],
          awayTeamId: stageWinners[i * 2 + 1],
          isCompleted: false,
          stage: "Octavos de final"
        });
      }
      logs.push(`🏆 ¡Dieciseisavos de final concluidos! Avanzan a Octavos de final.`);
    } else if (tournament.currentStage === "Octavos de final") {
      nextStage = "Cuartos de final";
      // Generate 4 matches for Quarterfinals from 8 winners
      for (let i = 0; i < 4; i++) {
        updatedMatches.push({
          id: `tmatch-qf-${i + 1}`,
          homeTeamId: stageWinners[i * 2],
          awayTeamId: stageWinners[i * 2 + 1],
          isCompleted: false,
          stage: "Cuartos de final"
        });
      }
      logs.push(`🏆 ¡Octavos de final concluidos! Avanzan a Cuartos de final.`);
    } else if (tournament.currentStage === "Cuartos de final") {
      nextStage = "Semifinal";
      // Generate 2 matches for Semifinals from the 4 winners
      for (let i = 0; i < 2; i++) {
        updatedMatches.push({
          id: `tmatch-sf-${i + 1}`,
          homeTeamId: stageWinners[i * 2],
          awayTeamId: stageWinners[i * 2 + 1],
          isCompleted: false,
          stage: "Semifinal"
        });
      }
      logs.push(`🏆 ¡Cuartos de final concluidos! Avanzan a Semifinales.`);
    } else if (tournament.currentStage === "Semifinal") {
      nextStage = "Final";
      // Generate 1 final match
      updatedMatches.push({
        id: `tmatch-f-1`,
        homeTeamId: stageWinners[0],
        awayTeamId: stageWinners[1],
        isCompleted: false,
        stage: "Final"
      });
      logs.push(`🔥 ¡Semifinales concluidas! Listos para la Gran Final.`);
    } else if (tournament.currentStage === "Final") {
      nextStage = "Concluido";
      winnerId = stageWinners[0];
      const champName = tournament.teams.find(t => t.id === winnerId)!.name;
      logs.push(`👑 ¡EL TORNEO HA FINALIZADO! ¡EL CAMPEÓN ES EL ${champName.toUpperCase()}! 🏆`);
    }

    setTournament({
      ...tournament,
      matches: updatedMatches,
      currentStage: nextStage,
      winnerId
    });

    setSimulationLog(prev => [...prev, ...logs]);
  };

  const getRelevantStages = (size: number): string[] => {
    if (size === 32) return ["Dieciseisavos de final", "Octavos de final", "Cuartos de final", "Semifinal", "Final"];
    if (size === 16) return ["Octavos de final", "Cuartos de final", "Semifinal", "Final"];
    if (size === 8) return ["Cuartos de final", "Semifinal", "Final"];
    return ["Semifinal", "Final"];
  };

  const getExpectedMatchCount = (stageName: string, totalTeams: number): number => {
    if (stageName === "Dieciseisavos de final") return 16;
    if (stageName === "Octavos de final") return 8;
    if (stageName === "Cuartos de final") return 4;
    if (stageName === "Semifinal") return 2;
    if (stageName === "Final") return 1;
    return 0;
  };

  const handleMatchTeamChange = (matchId: string, role: 'home' | 'away', teamId: string) => {
    setTempMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        return {
          ...m,
          homeTeamId: role === 'home' ? teamId : m.homeTeamId,
          awayTeamId: role === 'away' ? teamId : m.awayTeamId
        };
      }
      return m;
    }));
  };

  const getMatchupValidation = () => {
    if (!tournament || tempMatches.length === 0) return { isValid: true, errorDetails: "" };

    const currentStageMatchesAll = tournament.matches.filter(m => m.stage === tournament.currentStage);
    const stageTeamIds = Array.from(new Set(currentStageMatchesAll.flatMap(m => [m.homeTeamId, m.awayTeamId]))) as string[];

    const counts: Record<string, number> = {};
    stageTeamIds.forEach(id => {
      counts[id] = 0;
    });

    tempMatches.forEach(m => {
      if (counts[m.homeTeamId] !== undefined) counts[m.homeTeamId]++;
      if (counts[m.awayTeamId] !== undefined) counts[m.awayTeamId]++;
    });

    const duplicates: string[] = [];
    const missing: string[] = [];

    Object.entries(counts).forEach(([teamId, count]) => {
      const teamName = teams.find(t => t.id === teamId)?.name || teamId;
      if (count > 1) duplicates.push(teamName);
      if (count === 0) missing.push(teamName);
    });

    if (duplicates.length > 0 || missing.length > 0) {
      let errorDetails = "";
      if (duplicates.length > 0) {
        errorDetails += `Equipos duplicados: ${duplicates.join(', ')}. `;
      }
      if (missing.length > 0) {
        errorDetails += `Equipos sin partido asignado: ${missing.join(', ')}.`;
      }
      return { isValid: false, errorDetails };
    }

    return { isValid: true, errorDetails: "" };
  };

  const matchupValidation = getMatchupValidation();

  const handleSaveMatchups = () => {
    if (!tournament || !matchupValidation.isValid) return;

    const updatedMatches = tournament.matches.map(m => {
      if (m.stage === tournament.currentStage) {
        const tempMatch = tempMatches.find(tm => tm.id === m.id);
        if (tempMatch) {
          return {
            ...m,
            homeTeamId: tempMatch.homeTeamId,
            awayTeamId: tempMatch.awayTeamId
          };
        }
      }
      return m;
    });

    setTournament({
      ...tournament,
      matches: updatedMatches
    });
    setIsEditingMatchups(false);
    setSimulationLog(prev => [...prev, `📋 Enfrentamientos personalizados guardados para la etapa: ${tournament.currentStage}`]);
  };

  const handleRandomizeMatchups = () => {
    if (!tournament || tempMatches.length === 0) return;

    const currentStageMatchesAll = tournament.matches.filter(m => m.stage === tournament.currentStage);
    const stageTeamIds = currentStageMatchesAll.flatMap(m => [m.homeTeamId, m.awayTeamId]);
    
    // Shuffle
    const shuffledIds = [...stageTeamIds].sort(() => Math.random() - 0.5);

    const randomized = tempMatches.map((m, idx) => {
      return {
        ...m,
        homeTeamId: shuffledIds[idx * 2],
        awayTeamId: shuffledIds[idx * 2 + 1]
      };
    });

    setTempMatches(randomized);
  };

  const getTeamName = (id: string) => {
    return teams.find(t => t.id === id)?.name || "Esperando Rivales";
  };

  const getTeamLogo = (id: string) => {
    return teams.find(t => t.id === id)?.logoUrl || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=120&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
  };

  const getMatchByKeys = (stage: string, index: number) => {
    const stageMatches = tournament?.matches.filter(m => m.stage === stage) || [];
    return stageMatches[index];
  };

  return (
    <div className="space-y-6">
      
      {/* Pestañas internas */}
      <div className="flex gap-4 border-b border-slate-800 pb-0.5">
        <button
          onClick={() => setActiveTab('crear')}
          className={`pb-2.5 px-1 font-bold text-sm border-b-2 transition-colors cursor-pointer ${
            activeTab === 'crear' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-300'
          }`}
        >
          1. Configurar Copa Knockout
        </button>
        {tournament && (
          <button
            onClick={() => setActiveTab('bracket')}
            className={`pb-2.5 px-1 font-bold text-sm border-b-2 transition-colors cursor-pointer ${
              activeTab === 'bracket' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            2. Llaves y Simulación ({tournament.currentStage})
          </button>
        )}
      </div>

      {activeTab === 'crear' ? (
        
        /* 1. SECCIÓN DE CONFIGURACIÓN DEL TORNEO */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-bento-card relative overflow-hidden transition-all duration-300 hover:border-slate-700/60">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
              <Trophy className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-slate-100">Copa de Campeones Knockout</h2>
              <p className="text-xs text-slate-400">Selecciona 4, 8, 16 o 32 equipos para iniciar las llaves clasificatorias automáticas del Mundial</p>
            </div>
          </div>
 
          <div className="flex justify-between items-center bg-slate-950 p-4 rounded-xl border border-slate-800/80 mb-5 text-xs relative z-10">
            <span className="text-slate-400 font-medium">
              Equipos seleccionados: <strong className="text-emerald-400 font-bold font-mono text-sm">{selectedTeamIds.length}</strong>
            </span>
            <div className="flex gap-2">
              <button
                onClick={handleSelectAll}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 rounded-lg border border-slate-800 font-semibold cursor-pointer transition-all"
              >
                {selectedTeamIds.length === teams.length ? "Deseleccionar Todos" : "Seleccionar Todos"}
              </button>
            </div>
          </div>
 
          {/* Grid de Selección */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 relative z-10">
            {teams.map(t => {
              const isSelected = selectedTeamIds.includes(t.id);
              return (
                <div
                  key={t.id}
                  className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                    isSelected 
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                      : 'bg-slate-950 border-slate-850 hover:border-slate-800/80 text-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleTeam(t.id)}
                    className="flex items-center gap-3 truncate flex-grow text-left cursor-pointer"
                  >
                    <img 
                      src={t.logoUrl} 
                      alt={t.name} 
                      className="w-8 h-8 rounded-full object-cover border border-slate-800 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate">
                      <span className="text-xs font-semibold block truncate">{t.name}</span>
                      <span className="text-[10px] text-slate-500 font-mono">Ranking: {t.fifaRankingPoints || 1500} pts</span>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0 pl-1">
                    <button
                      type="button"
                      onClick={() => setEditingTeam(t)}
                      className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-emerald-400 rounded-lg transition-all cursor-pointer"
                      title="Editar Atributos de Equipo"
                    >
                      <Settings className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleTeam(t.id)}
                      className="text-slate-500 hover:text-emerald-400 transition-colors cursor-pointer"
                    >
                      {isSelected ? (
                        <CheckSquare className="w-4 h-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Square className="w-4 h-4 shrink-0 text-slate-600" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
 
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs relative z-10">
            <div className="text-slate-400 max-w-lg leading-relaxed">
              <Info className="w-4 h-4 text-emerald-500 inline mr-1.5 align-middle" />
              <span>
                Para mantener el formato de copa knockout directo y limpio (sin repechajes complejos), debes habilitar exactamente **4 equipos** (Semifinales), **8 equipos** (Cuartos), **16 equipos** (Octavos) o **32 equipos** (Dieciseisavos de final del Mundial).
              </span>
            </div>
 
            <button
              onClick={handleCreateTournament}
              disabled={selectedTeamIds.length !== 4 && selectedTeamIds.length !== 8 && selectedTeamIds.length !== 16 && selectedTeamIds.length !== 32}
              className={`px-6 py-3 rounded-xl font-display font-bold text-slate-950 flex items-center gap-2 transition-all cursor-pointer ${
                selectedTeamIds.length === 4 || selectedTeamIds.length === 8 || selectedTeamIds.length === 16 || selectedTeamIds.length === 32
                  ? 'bg-emerald-500 hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.35)]'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Crear Cuadro de Torneo</span>
            </button>
          </div>

        </div>

      ) : (
        
        /* 2. SECCIÓN DE VISUALIZACIÓN DEL BRACKET DEL TORNEO */
        <div className="space-y-6">
          
          {/* Campeón Final Banner */}
          {tournament.winnerId && (
            <div className="bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-emerald-500/10 border border-amber-500/30 rounded-2xl p-8 text-center shadow-bento-card relative overflow-hidden animate-fade-in">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-60 animate-pulse" />
              
              <div className="relative space-y-4">
                <div className="inline-flex p-4 bg-amber-500/15 border border-amber-500/30 text-amber-400 rounded-full animate-float">
                  <Trophy className="w-12 h-12" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">Torneo de Campeones Finalizado</span>
                  <h1 className="text-3xl font-display font-black text-slate-100 uppercase tracking-tight">🏆 ¡{getTeamName(tournament.winnerId)} ES EL CAMPEÓN! 🏆</h1>
                  <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
                    El equipo se consagra con el título de oro tras superar todas las llaves clasificatorias del simulador de fútbol de Inteligencia Artificial.
                  </p>
                </div>
 
                <div className="pt-3 flex justify-center gap-2">
                  <button
                    onClick={() => {
                      setTournament(null);
                      setActiveTab('crear');
                    }}
                    className="px-5 py-2.5 bg-slate-950 border border-slate-800 hover:bg-slate-900 text-slate-200 font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Configurar Nueva Copa</span>
                  </button>
                </div>
              </div>
            </div>
          )}
 
          {/* Botones de Control de la Simulación de Llaves */}
          {!tournament.winnerId && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-bento-card">
              <div>
                <span className="text-xs font-black text-emerald-400 uppercase tracking-widest font-mono">Próxima Jornada de Simulación</span>
                <h3 className="text-lg font-display font-bold text-slate-200 mt-0.5">Etapa Actual: {tournament.currentStage}</h3>
                <p className="text-xs text-slate-500">Simula los partidos de la fase en curso para clasificar a la siguiente ronda.</p>
              </div>
              
              <div className="flex flex-wrap gap-3 w-full md:w-auto justify-end">
                {/* Edit Matchups trigger (only if stage is not simulated yet) */}
                {!tournament.matches.some(m => m.stage === tournament.currentStage && m.isCompleted) && !isEditingMatchups && (
                  <button
                    onClick={() => {
                      setIsEditingMatchups(true);
                      setTempMatches(tournament.matches.filter(m => m.stage === tournament.currentStage));
                    }}
                    className="px-4 py-2.5 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>✏️ Personalizar Enfrentamientos</span>
                  </button>
                )}

                <button
                  onClick={handleSimulateStage}
                  disabled={isEditingMatchups}
                  className={`px-6 py-3 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-850 disabled:text-slate-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer`}
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Simular Llave de {tournament.currentStage}</span>
                </button>
              </div>
            </div>
          )}

          {/* Seccion de Edicion de Enfrentamientos en Linea */}
          {isEditingMatchups && tempMatches.length > 0 && (
            <div className="bg-slate-900 border-2 border-emerald-500/20 rounded-2xl p-6 space-y-6 shadow-bento-card animate-fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4 gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping shrink-0" />
                    Personalizar Enfrentamientos - {tournament.currentStage}
                  </h3>
                  <p className="text-xs text-slate-400">Modifica y empareja qué clubes juegan entre sí en esta ronda del torneo.</p>
                </div>
                <button
                  type="button"
                  onClick={handleRandomizeMatchups}
                  className="px-3 py-1.5 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-300 rounded-lg cursor-pointer transition-all flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Aleatorizar Llaves</span>
                </button>
              </div>

              {/* Matchups list for modification */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tempMatches.map((match, matchIdx) => {
                  const currentStageMatchesAll = tournament.matches.filter(m => m.stage === tournament.currentStage);
                  const stageTeamIds = currentStageMatchesAll.flatMap(m => [m.homeTeamId, m.awayTeamId]);
                  const stageTeams = tournament.teams.filter(t => stageTeamIds.includes(t.id));

                  return (
                    <div key={match.id} className="bg-slate-950 border border-slate-855 rounded-xl p-4 space-y-3 relative">
                      <div className="absolute top-2 right-2 px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-full text-[9px] font-mono font-bold text-slate-500">
                        Partido #{matchIdx + 1}
                      </div>
                      
                      <div className="space-y-3 pt-2">
                        {/* Home Team select */}
                        <div className="space-y-1">
                          <span className="text-[9px] text-slate-500 uppercase font-black tracking-wider">Local</span>
                          <select
                            value={match.homeTeamId}
                            onChange={(e) => handleMatchTeamChange(match.id, 'home', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
                          >
                            {stageTeams.map(t => (
                              <option key={t.id} value={t.id}>
                                {t.name} (Ranking: {t.fifaRankingPoints || 1500})
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Versus Indicator */}
                        <div className="flex justify-center">
                          <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">VS</span>
                        </div>

                        {/* Away Team select */}
                        <div className="space-y-1">
                          <span className="text-[9px] text-slate-500 uppercase font-black tracking-wider">Visitante</span>
                          <select
                            value={match.awayTeamId}
                            onChange={(e) => handleMatchTeamChange(match.id, 'away', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
                          >
                            {stageTeams.map(t => (
                              <option key={t.id} value={t.id}>
                                {t.name} (Ranking: {t.fifaRankingPoints || 1500})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Validation message and Actions */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-800 text-xs">
                <div>
                  {matchupValidation.isValid ? (
                    <div className="flex items-center gap-2 text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-lg">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                      <span>🟢 Enfrentamientos válidos: Todos los equipos participan en un único partido.</span>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1 text-rose-400 font-bold bg-rose-500/10 border border-rose-500/20 px-3 py-2 rounded-lg">
                      <span>🔴 Configuración de llaves incorrecta.</span>
                      <span className="text-[10px] font-medium text-slate-400">{matchupValidation.errorDetails}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setIsEditingMatchups(false)}
                    className="flex-1 sm:flex-initial px-4 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 rounded-lg text-slate-300 font-bold text-xs cursor-pointer transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={!matchupValidation.isValid}
                    onClick={handleSaveMatchups}
                    className="flex-1 sm:flex-initial px-5 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 font-black rounded-lg text-xs cursor-pointer transition-all shadow-[0_4px_12px_rgba(16,185,129,0.2)]"
                  >
                    Guardar Enfrentamientos
                  </button>
                </div>
              </div>
            </div>
          )}
 
          {/* Representación Visual de las Llaves del Torneo (Estructura Dinámica de Llaves) */}
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-6 min-w-[800px] lg:min-w-full">
              {getRelevantStages(tournament.teams.length).map((stageName) => {
                const expectedMatches = getExpectedMatchCount(stageName, tournament.teams.length);
                const isStageActive = tournament.currentStage === stageName;

                return (
                  <div key={stageName} className="flex-1 min-w-[240px] space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest font-display">
                        {stageName}
                      </h4>
                      {isStageActive && !tournament.winnerId && (
                        <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono font-bold uppercase tracking-wider animate-pulse">
                          En Curso
                        </span>
                      )}
                    </div>
                    
                    <div className="space-y-4">
                      {Array.from({ length: expectedMatches }).map((_, idx) => {
                        const match = getMatchByKeys(stageName, idx);
                        if (!match) {
                          return (
                            <div key={idx} className="bg-slate-900/10 border border-slate-850/40 border-dashed rounded-xl p-6 text-center text-[10px] text-slate-600 italic">
                              Esperando Clasificados
                            </div>
                          );
                        }

                        const hasLogoHome = !!getTeamLogo(match.homeTeamId);
                        const hasLogoAway = !!getTeamLogo(match.awayTeamId);

                        return (
                          <div 
                            key={match.id} 
                            className={`bg-slate-900 border rounded-2xl p-4 text-xs space-y-2.5 shadow-bento-card transition-all duration-200 hover:border-slate-700/60 ${
                              isStageActive && !match.isCompleted ? 'ring-1 ring-emerald-500/20 border-emerald-500/10' : 'border-slate-800/80'
                            }`}
                          >
                            <div className={`flex justify-between items-center p-2 rounded-lg transition-all ${
                              match.isCompleted && match.winnerId === match.homeTeamId 
                                ? 'bg-emerald-500/10 text-emerald-400 font-bold' 
                                : 'text-slate-300'
                            }`}>
                              <div className="flex items-center gap-2 truncate max-w-[150px]">
                                {hasLogoHome && (
                                  <img 
                                    src={getTeamLogo(match.homeTeamId)} 
                                    alt="logo" 
                                    className="w-5 h-5 rounded-full object-cover border border-slate-800 shrink-0" 
                                    referrerPolicy="no-referrer" 
                                  />
                                )}
                                <span className="truncate font-semibold text-slate-200">{getTeamName(match.homeTeamId)}</span>
                              </div>
                              <span className="font-mono text-sm">{match.isCompleted ? match.homeScore : '-'}</span>
                            </div>

                            <div className={`flex justify-between items-center p-2 rounded-lg transition-all ${
                              match.isCompleted && match.winnerId === match.awayTeamId 
                                ? 'bg-emerald-500/10 text-emerald-400 font-bold' 
                                : 'text-slate-300'
                            }`}>
                              <div className="flex items-center gap-2 truncate max-w-[150px]">
                                {hasLogoAway && (
                                  <img 
                                    src={getTeamLogo(match.awayTeamId)} 
                                    alt="logo" 
                                    className="w-5 h-5 rounded-full object-cover border border-slate-800 shrink-0" 
                                    referrerPolicy="no-referrer" 
                                  />
                                )}
                                <span className="truncate font-semibold text-slate-200">{getTeamName(match.awayTeamId)}</span>
                              </div>
                              <span className="font-mono text-sm">{match.isCompleted ? match.awayScore : '-'}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
 
          {/* Historial de Cronología / Logs de Simulación */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-bento-card transition-all duration-300 hover:border-slate-700/60">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3.5 font-display">Historial de Partidos Jugados en la Copa</h4>
            <div className="bg-slate-950 rounded-xl p-4 font-mono text-[11px] text-slate-300 space-y-2 max-h-[220px] overflow-y-auto border border-slate-850">
              {simulationLog.map((log, idx) => (
                <div key={idx} className="flex gap-2 border-b border-slate-900 pb-1.5 last:border-b-0 last:pb-0 leading-normal">
                  <span className="text-slate-500 font-bold shrink-0">[{idx + 1}]</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>
 
        </div>
      )}

      {/* MODAL DE EDICIÓN DE EQUIPO */}
      {editingTeam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/80 animate-fade-in" id="edit-team-modal">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-950/40">
              <div className="flex items-center gap-2.5">
                <img src={editingTeam.logoUrl} className="w-6 h-6 rounded-full object-cover border border-slate-800" referrerPolicy="no-referrer" />
                <h3 className="text-sm font-bold text-white">Editar Equipo: {editingTeam.name}</h3>
              </div>
              <button 
                onClick={() => setEditingTeam(null)}
                className="p-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Content */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (onUpdateTeam) {
                  onUpdateTeam(editingTeam);
                }
                if (tournament) {
                  setTournament(prev => prev ? {
                    ...prev,
                    teams: prev.teams.map(t => t.id === editingTeam.id ? editingTeam : t)
                  } : null);
                }
                setEditingTeam(null);
              }}
              className="p-6 space-y-4"
            >
              <div className="space-y-1.5">
                <label className="block text-[10px] text-slate-400 font-bold uppercase">Nombre del Equipo</label>
                <input 
                  type="text"
                  required
                  value={editingTeam.name}
                  onChange={(e) => setEditingTeam({ ...editingTeam, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] text-slate-400 font-bold uppercase">Director Técnico (Coach)</label>
                <input 
                  type="text"
                  value={editingTeam.coach || ''}
                  onChange={(e) => setEditingTeam({ ...editingTeam, coach: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] text-slate-400 font-bold uppercase">Estadio</label>
                <input 
                  type="text"
                  value={editingTeam.stadium || ''}
                  onChange={(e) => setEditingTeam({ ...editingTeam, stadium: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] text-slate-400 font-bold uppercase">Ataque (1-99)</label>
                  <input 
                    type="number"
                    min={1}
                    max={99}
                    value={editingTeam.attackRating || 75}
                    onChange={(e) => setEditingTeam({ ...editingTeam, attackRating: parseInt(e.target.value) || 75 })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] text-slate-400 font-bold uppercase">Defensa (1-99)</label>
                  <input 
                    type="number"
                    min={1}
                    max={99}
                    value={editingTeam.defenseRating || 75}
                    onChange={(e) => setEditingTeam({ ...editingTeam, defenseRating: parseInt(e.target.value) || 75 })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] text-slate-400 font-bold uppercase">Puntos Ranking FIFA (1000-2100)</label>
                <input 
                  type="number"
                  min={1000}
                  max={2100}
                  value={editingTeam.fifaRankingPoints || 1500}
                  onChange={(e) => setEditingTeam({ ...editingTeam, fifaRankingPoints: parseInt(e.target.value) || 1500 })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-bold shadow-[0_4px_12px_rgba(16,185,129,0.2)] transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              >
                <span>Guardar Cambios</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
