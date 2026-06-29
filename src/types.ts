export interface LocalUser {
  id: string;
  username: string;
  password?: string;
  isAdmin?: boolean;
  createdAt: string;
  avatarColor: string;
}

export interface Player {
  id: string;
  name: string;
  position: 'Portero' | 'Defensa' | 'Mediocampista' | 'Delantero';
  number: number;
  rating: number; // 1-100 overall skill rating
  goals: number;
  assists: number;
  gamesPlayed: number;
  yellowCards: number;
  redCards: number;
  fitness: number; // 0-100 physical condition / fitness
  isInjured: boolean;
  isSuspended: boolean;
  isStarter?: boolean; // true if starter (titular), false if substitute (suplente)
  goalsConceded?: number; // goles en contra, relevant for goalkeepers
  saveRatio?: number; // Efectividad en Atajadas (0-100%), relevant for goalkeepers
  shotConversion?: number; // Efectividad de cara al gol (0-100%), relevant for forwards
  recoveryRate?: number; // Capacidad de recuperación (0-100%), relevant for defenders and midfielders
  injuryProne?: number; // Propensión a lesiones (0-100)
  consecutiveMatches?: number; // Partidos seguidos jugados sin descansar
}

export interface MatchRecord {
  id: string;
  opponentFifaPoints: number;
  opponentName: string;
  ourScore: number;
  opponentScore: number;
  result: 'W' | 'D' | 'L'; // Win, Draw, Loss
}

export interface Team {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  goalsFor: number;
  goalsAgainst: number;
  matchesPlayed: number;
  wins: number;
  draws: number;
  losses: number;
  players: Player[];
  matchHistory: MatchRecord[];
  recentNews: string[]; // Recent events like news, fatigue notes
  stadium?: string;
  coach?: string;
  attackRating?: number; // Fuerza de ataque (Rating de Ataque vs. Rating de Defensa)
  defenseRating?: number; // Fuerza de defensa
  fifaRankingPoints?: number; // Puntos del ranking FIFA (ej. 1000 - 2100)
  recentForm?: string[]; // Racha de los últimos 12 partidos (ej. ['W', 'W', 'D', 'L', 'W', ...])
  recentGoalsScored?: number; // Goles a favor en los últimos 12 partidos
  recentGoalsConceded?: number; // Goles en contra en los últimos 12 partidos
  recentForm12?: string[]; // Racha de los últimos 12 partidos (clave para predicciones de alta precisión)
  recentGoalsScored12?: number; // Goles a favor en los últimos 12 partidos (clave para predicciones de alta precisión)
  recentGoalsConceded12?: number; // Goles en contra en los últimos 12 partidos (clave para predicciones de alta precisión)
  tacticalStyle?: 'Posesión' | 'Contraataque' | 'Defensivo'; // Estilo Táctico
}

export interface ScoreDistribution {
  scoreline: string; // e.g. "2 - 1"
  percentage: number; // e.g. 14.5
  count: number;
}

export interface PredictionResult {
  homeTeam: Team;
  awayTeam: Team;
  numSimulations: number;
  probabilities: {
    homeWin: number; // percentage
    draw: number; // percentage
    awayWin: number; // percentage
  };
  averageGoals: {
    home: number;
    away: number;
  };
  mostProbableScores: ScoreDistribution[];
  aiAnalysis?: string; // Markdown response from Gemini
  simulatedMatchHistory?: {
    homeScore: number;
    awayScore: number;
    scorerNames: string[];
  }[];
}

export interface TournamentMatch {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore?: number;
  awayScore?: number;
  winnerId?: string;
  isCompleted: boolean;
  stage: string; // e.g. "Cuartos de final", "Semifinal", "Final"
}

export interface Tournament {
  id: string;
  name: string;
  teams: Team[];
  matches: TournamentMatch[];
  currentStage: string;
  winnerId?: string;
}
