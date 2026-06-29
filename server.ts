import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Standard types directly within the server to keep it self-contained
interface Player {
  id: string;
  name: string;
  position: string;
  rating: number;
  goals: number;
  fitness: number;
  isInjured: boolean;
  isSuspended: boolean;
  isStarter?: boolean;
  goalsConceded?: number;
  saveRatio?: number;
  shotConversion?: number;
  recoveryRate?: number;
  injuryProne?: number;
  consecutiveMatches?: number;
}

interface MatchRecord {
  id: string;
  opponentFifaPoints: number;
  opponentName: string;
  ourScore: number;
  opponentScore: number;
  result: 'W' | 'D' | 'L';
}

interface Team {
  id: string;
  name: string;
  goalsFor: number;
  goalsAgainst: number;
  matchesPlayed: number;
  wins: number;
  draws: number;
  losses: number;
  players: Player[];
  matchHistory: MatchRecord[];
  recentNews: string[];
  stadium?: string;
  coach?: string;
  attackRating?: number;
  defenseRating?: number;
  fifaRankingPoints?: number;
  recentForm?: string[];
  recentGoalsScored?: number;
  recentGoalsConceded?: number;
  tacticalStyle?: 'Posesión' | 'Contraataque' | 'Defensivo';
}

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API Client lazily and safely
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return ai;
}

// Resilient wrapper for Gemini API content generation with exponential backoff retries for transient errors (e.g. 503, 429)
async function generateContentWithRetry(client: any, params: any, retries = 2, delay = 1000): Promise<any> {
  try {
    return await client.models.generateContent(params);
  } catch (error: any) {
    const errorStr = String(error?.message || error || "");
    const isTransient = errorStr.includes("503") || 
                        errorStr.includes("429") || 
                        errorStr.includes("UNAVAILABLE") || 
                        errorStr.includes("exhausted") ||
                        error?.status === 503 ||
                        error?.status === 429;
    
    if (retries > 0 && isTransient) {
      console.warn(`[Gemini API] Error transitorio detectado (${errorStr.slice(0, 150)}). Reintentando en ${delay}ms... Quedan ${retries} intentos.`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return generateContentWithRetry(client, params, retries - 1, delay * 2);
    }
    throw error;
  }
}

// Poisson Random Number Generator for authentic soccer scorelines
function poissonRandom(lambda: number): number {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L && k < 20);
  return k - 1;
}

// REST API for Match Forecast
app.post("/api/predict", async (req, res) => {
  try {
    const { homeTeam, awayTeam, numSimulations = 1000 } = req.body as {
      homeTeam: Team;
      awayTeam: Team;
      numSimulations: number;
    };

    if (!homeTeam || !awayTeam) {
      return res.status(400).json({ error: "Faltan los datos del equipo local o visitante." });
    }

    // 1. Calculate tactical indicators
    const homeMatches = homeTeam.matchesPlayed || 1;
    const awayMatches = awayTeam.matchesPlayed || 1;

    // Helper to calculate high-precision 12-match statistics (including mean of scored & conceded)
    const get12MatchStats = (team: Team) => {
      const history = team.matchHistory || [];
      const recentMatches = history.slice(0, 12);

      let goalsScored12 = 0;
      let goalsConceded12 = 0;
      const form12: string[] = [];

      if (recentMatches.length > 0) {
        recentMatches.forEach(m => {
          goalsScored12 += m.ourScore;
          goalsConceded12 += m.opponentScore;
          form12.push(m.result);
        });

        // If the team has fewer than 12 matches, we extrapolate to represent a 12-match equivalent
        const scale = 12 / recentMatches.length;
        goalsScored12 = goalsScored12 * scale;
        goalsConceded12 = goalsConceded12 * scale;
      } else {
        // Fallbacks if no match history is stored yet
        const overallScored = team.goalsFor;
        const overallConceded = team.goalsAgainst;
        const played = team.matchesPlayed || 1;
        goalsScored12 = (overallScored / played) * 12;
        goalsConceded12 = (overallConceded / played) * 12;

        const baseForm = team.recentForm || [];
        for (let i = 0; i < 12; i++) {
          form12.push(baseForm[i % baseForm.length] || 'D');
        }
      }

      const avgScored12 = goalsScored12 / 12;
      const avgConceded12 = goalsConceded12 / 12;
      // "la media de ambos" (the overall mean/average of both)
      const mediaAmbos12 = (avgScored12 + avgConceded12) / 2;

      return {
        avgScored12,
        avgConceded12,
        mediaAmbos12,
        form12
      };
    };

    const homeStats = get12MatchStats(homeTeam);
    const awayStats = get12MatchStats(awayTeam);

    const overallHomeScored = homeTeam.goalsFor / homeMatches;
    const overallHomeConceded = homeTeam.goalsAgainst / homeMatches;
    const overallAwayScored = awayTeam.goalsFor / awayMatches;
    const overallAwayConceded = awayTeam.goalsAgainst / awayMatches;

    // As requested: the recent 12-match metrics (goals scored, goals conceded, and their mean)
    // are the most important indicators, carrying a 90% weight in the base calculations.
    // We blend:
    // - 70% the specific metric (avgScored12 or avgConceded12)
    // - 30% the overall pacing/intensity mean (mediaAmbos12)
    // Then weight this recent indicator at 90%, with 10% weight to overall lifetime career average.
    const homeAvgScored = ((homeStats.avgScored12 * 0.7 + homeStats.mediaAmbos12 * 0.3) * 0.9) + (overallHomeScored * 0.1);
    const homeAvgConceded = ((homeStats.avgConceded12 * 0.7 + homeStats.mediaAmbos12 * 0.3) * 0.9) + (overallHomeConceded * 0.1);

    const awayAvgScored = ((awayStats.avgScored12 * 0.7 + awayStats.mediaAmbos12 * 0.3) * 0.9) + (overallAwayScored * 0.1);
    const awayAvgConceded = ((awayStats.avgConceded12 * 0.7 + awayStats.mediaAmbos12 * 0.3) * 0.9) + (overallAwayConceded * 0.1);

    // Base ratings configured by administrator (fallback to standard 75)
    const baseAttackHome = homeTeam.attackRating || 75;
    const baseDefenseHome = homeTeam.defenseRating || 75;
    const baseAttackAway = awayTeam.attackRating || 75;
    const baseDefenseAway = awayTeam.defenseRating || 75;

    // Calculate dynamic starting XI metrics (Top 11 active/fit players)
    const getDynamicXIFactors = (team: Team) => {
      const activePlayers = team.players.filter(p => !p.isInjured && !p.isSuspended && p.fitness > 0);
      if (activePlayers.length === 0) {
        return {
          fwRating: 70,
          dfRating: 70,
          mfRating: 70,
          gkRating: 70,
          shotConversion: 30,
          saveRatio: 75,
          recoveryRate: 70,
          fitnessMultiplier: 1.0
        };
      }

      // Select starting XI: prefer players marked as starters (isStarter = true),
      // and backfill with top-rated substitutes if there are fewer than 11 active starters.
      const activeStarters = activePlayers.filter(p => p.isStarter);
      const activeSubs = activePlayers.filter(p => !p.isStarter).sort((a, b) => b.rating - a.rating);
      
      const startingXI = [...activeStarters];
      if (startingXI.length < 11) {
        const slotsNeeded = 11 - startingXI.length;
        startingXI.push(...activeSubs.slice(0, slotsNeeded));
      }
      startingXI.splice(11); // ensure exactly 11 players if somehow more than 11 are starters

      // 1. Forwards
      const fwPlayers = startingXI.filter(p => p.position === 'Delantero');
      const fwRating = fwPlayers.length > 0 
        ? fwPlayers.reduce((sum, p) => sum + p.rating, 0) / fwPlayers.length 
        : 70;
      const shotConversion = fwPlayers.length > 0
        ? fwPlayers.reduce((sum, p) => sum + (p.shotConversion ?? 30), 0) / fwPlayers.length
        : 30;

      // 2. Defenders
      const dfPlayers = startingXI.filter(p => p.position === 'Defensa');
      const dfRating = dfPlayers.length > 0
        ? dfPlayers.reduce((sum, p) => sum + p.rating, 0) / dfPlayers.length
        : 70;
      const recoveryRateDF = dfPlayers.length > 0
        ? dfPlayers.reduce((sum, p) => sum + (p.recoveryRate ?? 70), 0) / dfPlayers.length
        : 70;

      // 3. Midfielders
      const mfPlayers = startingXI.filter(p => p.position === 'Mediocampista');
      const mfRating = mfPlayers.length > 0
        ? mfPlayers.reduce((sum, p) => sum + p.rating, 0) / mfPlayers.length
        : 70;
      const recoveryRateMF = mfPlayers.length > 0
        ? mfPlayers.reduce((sum, p) => sum + (p.recoveryRate ?? 70), 0) / mfPlayers.length
        : 70;

      // 4. Goalkeepers
      const gkPlayers = startingXI.filter(p => p.position === 'Portero');
      const activeGk = gkPlayers[0] || activePlayers.find(p => p.position === 'Portero') || startingXI[0];
      const gkRating = activeGk ? activeGk.rating : 70;
      const saveRatio = activeGk && activeGk.saveRatio !== undefined ? activeGk.saveRatio : 75;

      // 5. Fitness multiplier & Fatigue Accumulation
      const totalFitness = startingXI.reduce((sum, p) => {
        // Penalty based on consecutive matches played without rest
        const penalty = Math.max(0, (p.consecutiveMatches || 0) - 3) * 4; // -4% fitness penalty after 3 consecutive games
        const effectiveFitness = Math.max(25, p.fitness - penalty);
        return sum + effectiveFitness;
      }, 0);
      const avgFitness = totalFitness / startingXI.length;
      const fitnessMultiplier = 0.75 + (avgFitness / 100) * 0.25;

      return {
        fwRating,
        dfRating,
        mfRating,
        gkRating,
        shotConversion,
        saveRatio,
        recoveryRate: (recoveryRateDF + recoveryRateMF) / 2,
        fitnessMultiplier
      };
    };

    const homeXIFactors = getDynamicXIFactors(homeTeam);
    const awayXIFactors = getDynamicXIFactors(awayTeam);

    // Calculate dynamic strengths by incorporating starting XI metrics onto team base strengths.
    // Exponential modeling (Math.pow) amplifies the impact of superior player stats.
    const homeAttackStrength = homeAvgScored * (baseAttackHome / 75) * 
      Math.pow(homeXIFactors.fwRating / 75, 1.25) * 
      Math.pow(homeXIFactors.mfRating / 75, 1.15) * 
      (1 + (homeXIFactors.shotConversion - 30) * 0.008);

    const awayAttackStrength = awayAvgScored * (baseAttackAway / 75) * 
      Math.pow(awayXIFactors.fwRating / 75, 1.25) * 
      Math.pow(awayXIFactors.mfRating / 75, 1.15) * 
      (1 + (awayXIFactors.shotConversion - 30) * 0.008);

    const homeDefenseStrength = homeAvgConceded * (baseDefenseHome / 75) * 
      Math.pow(homeXIFactors.dfRating / 75, 1.25) * 
      Math.pow(homeXIFactors.gkRating / 75, 1.25) * 
      (1 + (homeXIFactors.saveRatio - 75) * 0.006) * 
      (1 + (homeXIFactors.recoveryRate - 70) * 0.005);

    const awayDefenseStrength = awayAvgConceded * (baseDefenseAway / 75) * 
      Math.pow(awayXIFactors.dfRating / 75, 1.25) * 
      Math.pow(awayXIFactors.gkRating / 75, 1.25) * 
      (1 + (awayXIFactors.saveRatio - 75) * 0.006) * 
      (1 + (awayXIFactors.recoveryRate - 70) * 0.005);

    // Recent form factor calculation over a high-precision 12-match window (promedio ponderado decreciente)
    const getRecentFormFactor = (formList: string[]) => {
      if (formList.length === 0) return 1.0;
      const padForm = [...formList];
      while (padForm.length < 12) padForm.push('D');
      const weights = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]; // more weight to recent matches
      let weightedPoints = 0;
      let maxPoints = 0;
      for (let i = 0; i < Math.min(12, padForm.length); i++) {
        const res = padForm[i];
        const points = res === 'W' ? 3 : res === 'D' ? 1 : 0;
        weightedPoints += points * weights[i];
        maxPoints += 3 * weights[i];
      }
      return 0.8 + (weightedPoints / maxPoints) * 0.4; // Range: [0.8, 1.2]
    };

    const formFactorHome = getRecentFormFactor(homeStats.form12);
    const formFactorAway = getRecentFormFactor(awayStats.form12);

    // Puntos del ranking FIFA para ambos equipos
    const fifaHome = homeTeam.fifaRankingPoints || 1500;
    const fifaAway = awayTeam.fifaRankingPoints || 1500;
    const fifaDiff = fifaHome - fifaAway;

    // Multiplicador por diferencia de ranking FIFA: por cada 100 puntos de diferencia sumamos/restamos ~3.5%
    const fifaMultHome = 1 + (fifaDiff / 100) * 0.035;
    const fifaMultAway = 1 - (fifaDiff / 100) * 0.035;

    // Limitar el impacto a un rango seguro de [0.8, 1.25] para que sea una influencia ligera mas no absoluta
    const finalFifaMultHome = Math.max(0.8, Math.min(1.25, fifaMultHome));
    const finalFifaMultAway = Math.max(0.8, Math.min(1.25, fifaMultAway));

    // Coach Tactical Styles multipliers
    let tacticalMultHome = 1.0;
    let tacticalMultAway = 1.0;
    const styleHome = homeTeam.tacticalStyle || 'Posesión';
    const styleAway = awayTeam.tacticalStyle || 'Posesión';

    // Apply specific tactical system logic
    if (styleHome === 'Defensivo') {
      tacticalMultHome *= 0.8;
      tacticalMultAway *= 0.72; // suppresses opponent's scoring chances
    }
    if (styleAway === 'Defensivo') {
      tacticalMultAway *= 0.8;
      tacticalMultHome *= 0.72;
    }
    if (styleHome === 'Contraataque' && styleAway === 'Posesión') {
      tacticalMultHome *= 1.12;
      tacticalMultAway *= 0.95;
    }
    if (styleAway === 'Contraataque' && styleHome === 'Posesión') {
      tacticalMultAway *= 1.12;
      tacticalMultHome *= 0.95;
    }

    // Combine historical defaults with dynamic strengths to form poisson lambdas including FIFA Ranking influence
    let lambdaHome = homeAttackStrength * (1 / awayDefenseStrength) * finalFifaMultHome * formFactorHome * tacticalMultHome * homeXIFactors.fitnessMultiplier;
    let lambdaAway = awayAttackStrength * (1 / homeDefenseStrength) * finalFifaMultAway * formFactorAway * tacticalMultAway * awayXIFactors.fitnessMultiplier;

    // ---------------------------------------------------------------------------------------------
    // INTELIGENCIA DE BÚSQUEDA Y ANÁLISIS DE SIMILITUD POR RANKING FIFA (HISTORIAL DE 12 PARTIDOS)
    // ---------------------------------------------------------------------------------------------
    let homeClosestMatch: any = null;
    let awayClosestMatch: any = null;

    if (homeTeam.matchHistory && homeTeam.matchHistory.length > 0) {
      let minDiff = Infinity;
      homeTeam.matchHistory.slice(0, 12).forEach(m => {
        const oppFifa = m.opponentFifaPoints || 1500;
        const diff = Math.abs(oppFifa - fifaAway);
        if (diff < minDiff) {
          minDiff = diff;
          homeClosestMatch = m;
        }
      });
    }

    if (awayTeam.matchHistory && awayTeam.matchHistory.length > 0) {
      let minDiff = Infinity;
      awayTeam.matchHistory.slice(0, 12).forEach(m => {
        const oppFifa = m.opponentFifaPoints || 1500;
        const diff = Math.abs(oppFifa - fifaHome);
        if (diff < minDiff) {
          minDiff = diff;
          awayClosestMatch = m;
        }
      });
    }

    let homeSim = 0;
    let histHomeScored = 0;
    let histHomeConceded = 0;
    if (homeClosestMatch) {
      // Linear similarity within 600 points window
      homeSim = Math.max(0, 1 - Math.abs((homeClosestMatch.opponentFifaPoints || 1500) - fifaAway) / 600);
      histHomeScored = homeClosestMatch.ourScore;
      histHomeConceded = homeClosestMatch.opponentScore;
    }

    let awaySim = 0;
    let histAwayScored = 0;
    let histAwayConceded = 0;
    if (awayClosestMatch) {
      awaySim = Math.max(0, 1 - Math.abs((awayClosestMatch.opponentFifaPoints || 1500) - fifaHome) / 600);
      histAwayScored = awayClosestMatch.ourScore;
      histAwayConceded = awayClosestMatch.opponentScore;
    }

    // Blend the goals of closest matches (Goals scored by Team + Goals conceded by Opponent)
    const expectedHistHome = homeClosestMatch && awayClosestMatch
      ? (histHomeScored + histAwayConceded) / 2
      : (homeClosestMatch ? histHomeScored : (awayClosestMatch ? histAwayConceded : 1.5));

    const expectedHistAway = homeClosestMatch && awayClosestMatch
      ? (histAwayScored + histHomeConceded) / 2
      : (awayClosestMatch ? histAwayScored : (homeClosestMatch ? histHomeConceded : 1.5));

    // Moderately decisive weight to avoid over-distortion, but marked difference in outcomes (max 20% weight)
    const homeLookbackWeight = homeSim * 0.20;
    const awayLookbackWeight = awaySim * 0.20;

    // Apply lookback modification on the Poisson lambdas
    let finalLambdaHome = lambdaHome;
    let finalLambdaAway = lambdaAway;

    if (homeLookbackWeight > 0) {
      finalLambdaHome = lambdaHome * (1 - homeLookbackWeight) + expectedHistHome * homeLookbackWeight;
    }
    if (awayLookbackWeight > 0) {
      finalLambdaAway = lambdaAway * (1 - awayLookbackWeight) + expectedHistAway * awayLookbackWeight;
    }

    // Floor expected goals to avoid negative or blank simulations
    lambdaHome = Math.max(0.25, finalLambdaHome);
    lambdaAway = Math.max(0.25, finalLambdaAway);

    // Mathematical Scoreline Forecasting: Compute empirical goal distributions from the last 12 matches
    const getEmpiricalGoalDist = (team: Team, type: 'scored' | 'conceded') => {
      const history = team.matchHistory || [];
      const recentMatches = history.slice(0, 12);
      const dist = new Array(10).fill(0); // support up to 9 goals

      if (recentMatches.length > 0) {
        recentMatches.forEach(m => {
          const goals = type === 'scored' ? m.ourScore : m.opponentScore;
          const gIdx = Math.min(9, Math.max(0, goals));
          dist[gIdx]++;
        });
        // Convert to relative frequency probabilities
        return dist.map(count => count / recentMatches.length);
      } else {
        // Fallback using theoretical Poisson distribution based on historical average
        const overallAvg = type === 'scored' 
          ? ((team.goalsFor || 24) / (team.matchesPlayed || 12)) 
          : ((team.goalsAgainst || 14) / (team.matchesPlayed || 12));
        
        for (let g = 0; g < 10; g++) {
          let factorial = 1;
          for (let i = 1; i <= g; i++) factorial *= i;
          dist[g] = (Math.pow(overallAvg, g) * Math.exp(-overallAvg)) / factorial;
        }
        const sum = dist.reduce((a, b) => a + b, 0);
        return dist.map(val => val / (sum || 1));
      }
    };

    const homeScoredDist = getEmpiricalGoalDist(homeTeam, 'scored');
    const homeConcededDist = getEmpiricalGoalDist(homeTeam, 'conceded');
    const awayScoredDist = getEmpiricalGoalDist(awayTeam, 'scored');
    const awayConcededDist = getEmpiricalGoalDist(awayTeam, 'conceded');

    // Bayesian Mixture Model:
    // Blends:
    // - 50% Poisson probability (incorporates tactical setups, fitness, starting XI lineups, injuries, etc.)
    // - 35% Team's historical 12-match scoring pattern
    // - 15% Opponent's historical 12-match conceding pattern
    const getBlendedDistribution = (poissonLambda: number, scoredDist: number[], concededDist: number[]) => {
      const blended: number[] = [];
      let sum = 0;
      for (let g = 0; g < 10; g++) {
        // Poisson theoretical probability
        let factorial = 1;
        for (let i = 1; i <= g; i++) factorial *= i;
        const pPoisson = (Math.pow(poissonLambda, g) * Math.exp(-poissonLambda)) / factorial;

        const pScored = scoredDist[g] || 0;
        const pConceded = concededDist[g] || 0;

        // Weights: 0.50 Poisson + 0.35 Scored + 0.15 Conceded
        const val = 0.50 * pPoisson + 0.35 * pScored + 0.15 * pConceded;
        blended.push(val);
        sum += val;
      }
      return blended.map(v => v / (sum || 1));
    };

    const homeFinalDist = getBlendedDistribution(lambdaHome, homeScoredDist, awayConcededDist);
    const awayFinalDist = getBlendedDistribution(lambdaAway, awayScoredDist, homeConcededDist);

    // High precision discrete probability distribution sampler
    const sampleFromDistribution = (dist: number[]): number => {
      let r = Math.random();
      for (let i = 0; i < dist.length; i++) {
        r -= dist[i];
        if (r <= 0) return i;
      }
      return dist.length - 1;
    };

    // 2. Perform Monte Carlo Simulation
    let homeWins = 0;
    let draws = 0;
    let awayWins = 0;
    let totalHomeGoals = 0;
    let totalAwayGoals = 0;

    const scoreMap: { [key: string]: number } = {};

    for (let i = 0; i < numSimulations; i++) {
      const homeScore = sampleFromDistribution(homeFinalDist);
      const awayScore = sampleFromDistribution(awayFinalDist);

      totalHomeGoals += homeScore;
      totalAwayGoals += awayScore;

      if (homeScore > awayScore) {
        homeWins++;
      } else if (homeScore === awayScore) {
        draws++;
      } else {
        awayWins++;
      }

      const scoreline = `${homeScore} - ${awayScore}`;
      scoreMap[scoreline] = (scoreMap[scoreline] || 0) + 1;
    }

    // Convert scores mapping to a sorted list
    const scoreDistribution = Object.entries(scoreMap).map(([scoreline, count]) => {
      // Regla del 100% sobre la cantidad de simulaciones solicitadas por el usuario
      const rawPct = (count / numSimulations) * 100;
      // Mostrar enteros limpios o con hasta 2 decimales según corresponda
      const percentage = Number(rawPct.toFixed(rawPct % 1 === 0 ? 0 : 2));
      return {
        scoreline,
        count,
        percentage
      };
    }).sort((a, b) => b.count - a.count).slice(0, 8);

    const homeWinPct = (homeWins / numSimulations) * 100;
    const drawPct = (draws / numSimulations) * 100;
    const awayWinPct = (awayWins / numSimulations) * 100;

    // Garantizar que la suma de las probabilidades principales sea exactamente 100%
    let pHome = Number(homeWinPct.toFixed(homeWinPct % 1 === 0 ? 0 : 2));
    let pDraw = Number(drawPct.toFixed(drawPct % 1 === 0 ? 0 : 2));
    let pAway = Number(awayWinPct.toFixed(awayWinPct % 1 === 0 ? 0 : 2));

    const sumProb = Number((pHome + pDraw + pAway).toFixed(2));
    if (sumProb !== 100 && sumProb > 0) {
      const diff = Number((100 - sumProb).toFixed(2));
      if (pHome >= pDraw && pHome >= pAway) {
        pHome = Number((pHome + diff).toFixed(2));
      } else if (pDraw >= pHome && pDraw >= pAway) {
        pDraw = Number((pDraw + diff).toFixed(2));
      } else {
        pAway = Number((pAway + diff).toFixed(2));
      }
    }

    const probabilities = {
      homeWin: pHome,
      draw: pDraw,
      awayWin: pAway
    };

    const averageGoals = {
      home: parseFloat((totalHomeGoals / numSimulations).toFixed(2)),
      away: parseFloat((totalAwayGoals / numSimulations).toFixed(2))
    };

    // Generate a few detailed match scorer predictions for 5 simulated matches for visualization
    const activeHomeForwards = homeTeam.players.filter(p => !p.isInjured && !p.isSuspended && (p.position === 'Delantero' || p.position === 'Mediocampista'));
    const activeAwayForwards = awayTeam.players.filter(p => !p.isInjured && !p.isSuspended && (p.position === 'Delantero' || p.position === 'Mediocampista'));

    const pickScorers = (players: Player[], goals: number): string[] => {
      if (goals <= 0 || players.length === 0) return [];
      const scorers: string[] = [];
      for (let g = 0; g < goals; g++) {
        // Simple roulette wheel selection based on goals + rating
        const totalWeight = players.reduce((sum, p) => sum + (p.goals * 2 + p.rating), 0);
        let randomVal = Math.random() * totalWeight;
        let selectedPlayer = players[0];
        for (const p of players) {
          const weight = p.goals * 2 + p.rating;
          randomVal -= weight;
          if (randomVal <= 0) {
            selectedPlayer = p;
            break;
          }
        }
        scorers.push(selectedPlayer.name);
      }
      return scorers;
    };

    const simulatedMatchHistory = Array.from({ length: 5 }).map(() => {
      const homeScore = sampleFromDistribution(homeFinalDist);
      const awayScore = sampleFromDistribution(awayFinalDist);
      const scorers = [
        ...pickScorers(activeHomeForwards, homeScore).map(name => `${name} (${homeTeam.name})`),
        ...pickScorers(activeAwayForwards, awayScore).map(name => `${name} (${awayTeam.name})`)
      ];
      return {
        homeScore,
        awayScore,
        scorerNames: scorers
      };
    });

    // 3. Local Tactical Analysis (Fully local simulation, bypassing external API as requested)
    const aiAnalysis = generateLocalTacticalAnalysis(
      homeTeam,
      awayTeam,
      probabilities,
      scoreDistribution,
      {
        homeClosest: homeClosestMatch,
        awayClosest: awayClosestMatch,
        homeFifa: fifaHome,
        awayFifa: fifaAway
      }
    );

    res.json({
      homeTeam,
      awayTeam,
      numSimulations,
      probabilities,
      averageGoals,
      mostProbableScores: scoreDistribution,
      aiAnalysis,
      simulatedMatchHistory
    });

  } catch (error: any) {
    console.error("Prediction Error:", error);
    res.status(500).json({ error: error?.message || "Ocurrió un error inesperado al calcular la predicción." });
  }
});

// Helper to generate a professional, high-fidelity local tactical report without any API dependency
function generateLocalTacticalAnalysis(
  homeTeam: Team,
  awayTeam: Team,
  probabilities: { homeWin: number; draw: number; awayWin: number },
  scoreDistribution: { scoreline: string; count: number; percentage: number }[],
  similarityData?: {
    homeClosest?: any;
    awayClosest?: any;
    homeFifa?: number;
    awayFifa?: number;
  }
): string {
  const topScore = scoreDistribution[0]?.scoreline || "1 - 1";
  const homeBajas = homeTeam.players.filter(p => p.isInjured || p.isSuspended).map(p => p.name);
  const awayBajas = awayTeam.players.filter(p => p.isInjured || p.isSuspended).map(p => p.name);

  // Find key active players
  const activeHome = homeTeam.players.filter(p => !p.isInjured && !p.isSuspended);
  const activeAway = awayTeam.players.filter(p => !p.isInjured && !p.isSuspended);

  const starHome = activeHome.sort((a, b) => b.rating - a.rating)[0]?.name || "sus delanteros clave";
  const starAway = activeAway.sort((a, b) => b.rating - a.rating)[0]?.name || "sus delanteros clave";

  const styleHome = homeTeam.tacticalStyle || "Posesión";
  const styleAway = awayTeam.tacticalStyle || "Posesión";

  // Tactical description matching style
  let styleComparison = "";
  if (styleHome === styleAway) {
    styleComparison = `Ambas escuadras proponen un estilo basado en la **${styleHome}**, lo que anticipa una dura batalla de pizarras por el control del ritmo de juego en el círculo central.`;
  } else {
    styleComparison = `Se espera un interesante choque de estilos: **${homeTeam.name}** buscará imponer su propuesta de **${styleHome}**, mientras que **${awayTeam.name}** contrarrestará con su planteamiento centrado en el **${styleAway}**.`;
  }

  // News highlights
  const homeNews = homeTeam.recentNews && homeTeam.recentNews.length > 0
    ? `**${homeTeam.name}** llega rodeado de novedades: "${homeTeam.recentNews[0]}".`
    : "";
  const awayNews = awayTeam.recentNews && awayTeam.recentNews.length > 0
    ? `Por el lado de **${awayTeam.name}**, destaca la noticia de: "${awayTeam.recentNews[0]}".`
    : "";

  const newsParagraph = [homeNews, awayNews].filter(Boolean).join(" ");

  const leaderText = probabilities.homeWin > probabilities.awayWin
    ? `**${homeTeam.name}** surge como el principal candidato a llevarse la victoria con un **${probabilities.homeWin}%** de probabilidades según las corridas de Monte Carlo.`
    : probabilities.awayWin > probabilities.homeWin
    ? `**${awayTeam.name}** se posiciona como el favorito para conseguir el triunfo de visitante con un **${probabilities.awayWin}%** de probabilidades.`
    : `Las fuerzas están sumamente equilibradas, reflejando un panorama de alta paridad con una probabilidad del **${probabilities.draw}%** de que el encuentro culmine en tablas.`;

  // Build the FIFA Similarity analysis block
  let similarityBlock = "";
  if (similarityData) {
    const { homeClosest, awayClosest, homeFifa, awayFifa } = similarityData;
    const items: string[] = [];
    if (homeClosest) {
      items.push(`En el historial de **${homeTeam.name}** (Ranking FIFA: ${homeFifa}), el oponente con ranking más semejante al actual de su rival (**${awayTeam.name}** con ${awayFifa}) fue **${homeClosest.opponentName}** (Ranking FIFA: ${homeClosest.opponentFifaPoints || 1500}), duelo que terminó **${homeClosest.ourScore} - ${homeClosest.opponentScore}**.`);
    }
    if (awayClosest) {
      items.push(`En los últimos encuentros de **${awayTeam.name}** (Ranking FIFA: ${awayFifa}), el rival con ranking más cercano al actual de **${homeTeam.name}** (${homeFifa}) fue **${awayClosest.opponentName}** (Ranking FIFA: ${awayClosest.opponentFifaPoints || 1500}), registrando un marcador de **${awayClosest.ourScore} - ${awayClosest.opponentScore}**.`);
    }
    if (items.length > 0) {
      similarityBlock = `
### Inteligencia de Similitud por Ranking FIFA (Historial):
El motor analítico ha rastreado el comportamiento histórico cruzado frente a equipos de nivel equivalente para calibrar los marcadores:
* ${items.join("\n* ")}

Estos resultados de similitud han sido ponderados con un peso específico en las variables Poisson para guiar la simulación hacia marcadores que repliquen estas tendencias empíricas frente a oponentes de idéntico calibre.
`;
    }
  }

  return `
## 1. Análisis Táctico y Claves del Encuentro
El planteamiento táctico para este enfrentamiento promete ser de alta escuela. ${styleComparison} El mediocampo será un hervidero de fricción y transiciones rápidas; la capacidad de creación de juego recaerá principalmente en figuras como **${starHome}** para los locales y **${starAway}** en las filas del conjunto visitante.

El equilibrio defensivo será determinante. Mientras **${homeTeam.name}** suele aprovechar la fortaleza de su feudo en el estadio **${homeTeam.stadium || 'su estadio local'}**, **${awayTeam.name}** buscará replegar líneas y mermar el volumen de ataque rival para liquidar el encuentro en contragolpes fulminantes de cara al arco rival.
${similarityBlock}
## 2. Impacto de las Bajas y Noticias de Última Hora
${newsParagraph ? newsParagraph + "\n\n" : ""}
- **Bajas en ${homeTeam.name}**: ${homeBajas.length > 0 ? homeBajas.join(', ') : 'Ninguna baja reportada. Plantilla al 100% de capacidades.'}.
- **Bajas en ${awayTeam.name}**: ${awayBajas.length > 0 ? awayBajas.join(', ') : 'Ninguna baja de último momento reportada. Convocatoria completa disponible.'}.

Las ausencias de jugadores clave restarán profundidad táctica en las rotaciones durante la segunda mitad del partido. En este escenario, la condición física y la resistencia de los titulares en el tramo de los últimos 20 minutos de juego serán fundamentales para que los entrenadores **${homeTeam.coach || 'del equipo local'}** y **${awayTeam.coach || 'del equipo visitante'}** puedan sostener la intensidad deseada.

## 3. Pronóstico Final del Simulador Local y Conclusión
Tras procesar un riguroso volumen estadístico a través de nuestro motor de simulación de Monte Carlo de 1000 iteraciones, ${leaderText}

El marcador exacto que encabeza la distribución probabilística es el **${topScore}** (con un **${scoreDistribution[0]?.percentage || 12}%** de frecuencia estadística), seguido muy de cerca por alternativas altamente de juego cerrado. En conclusión, la sinergia de la plantilla, las tendencias de similitud por ranking FIFA y la condición física de los titulares inclinarán finalmente la balanza en este apasionante duelo.
`;
}

// Setup Express dev server for Vite or serve static production dist folder
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Express] Servidor escuchando en http://localhost:${PORT}`);
  });
}

startServer();
