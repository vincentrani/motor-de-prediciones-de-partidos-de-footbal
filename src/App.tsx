import React, { useState, useEffect } from 'react';
import { Team, LocalUser } from './types';
import { INITIAL_TEAMS, getFlagUrl } from './mockData';
import Simulator from './components/Simulator';
import TeamManager from './components/TeamManager';
import TeamCreator from './components/TeamCreator';
import TournamentSimulator from './components/TournamentSimulator';
import { 
  Trophy, Sparkles, Settings, Users, Calendar, 
  Database, HelpCircle, Shield, Volume2,
  User, UserPlus, UserCheck, Trash2, Plus, X, ChevronDown
} from 'lucide-react';

const AVATAR_COLORS = [
  '#10b981', // Emerald
  '#0ea5e9', // Sky
  '#f59e0b', // Amber
  '#e11d48', // Rose
  '#8b5cf6', // Violet
  '#f97316', // Orange
  '#06b6d4', // Cyan
];

export default function App() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [activeTab, setActiveTab] = useState<'simulator' | 'manager' | 'creator' | 'tournament'>('simulator');

  // User Profile states
  const [users, setUsers] = useState<LocalUser[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [showUserModal, setShowUserModal] = useState<boolean>(false);
  const [newUsername, setNewUsername] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>(AVATAR_COLORS[0]);
  
  // Auth states for switching or logging in
  const [userToAuthenticate, setUserToAuthenticate] = useState<LocalUser | null>(null);
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  // 1. Load users list and current user session on mount
  useEffect(() => {
    const savedUsersStr = localStorage.getItem('soccer_predictor_users');
    let savedUsers: LocalUser[] = [];
    if (savedUsersStr) {
      try {
        savedUsers = JSON.parse(savedUsersStr);
      } catch (e) {
        console.error("Error parsing users", e);
      }
    }

    if (savedUsers.length === 0) {
      const defaultUser: LocalUser = {
        id: 'user-default',
        username: 'Usuario Principal',
        createdAt: new Date().toISOString(),
        avatarColor: '#10b981'
      };
      savedUsers = [defaultUser];
    }

    // Asegurar que el usuario administrador 'vincentrani' con la contraseña solicitada exista siempre
    const adminExists = savedUsers.some(u => u.username.toLowerCase() === 'vincentrani');
    if (!adminExists) {
      const adminUser: LocalUser = {
        id: 'user-admin-vincentrani',
        username: 'vincentrani',
        password: 'U37183718u',
        isAdmin: true,
        createdAt: new Date().toISOString(),
        avatarColor: '#e11d48' // Color Rose/Rojo
      };
      savedUsers.push(adminUser);
    }

    localStorage.setItem('soccer_predictor_users', JSON.stringify(savedUsers));
    setUsers(savedUsers);

    const savedCurrentUserId = localStorage.getItem('soccer_predictor_current_user_id') || 'user-default';
    const exists = savedUsers.some(u => u.id === savedCurrentUserId);
    const activeId = exists ? savedCurrentUserId : savedUsers[0].id;
    setCurrentUserId(activeId);
    localStorage.setItem('soccer_predictor_current_user_id', activeId);
  }, []);

  // 2. Load teams from user-specific key in localStorage when user session changes
  useEffect(() => {
    if (!currentUserId) return;

    const storageKey = `soccer_predictor_teams_${currentUserId}`;
    const saved = localStorage.getItem(storageKey);
    // Backward compatibility check
    const legacySaved = currentUserId === 'user-default' ? localStorage.getItem('soccer_predictor_teams') : null;
    const finalSaved = saved || legacySaved;

    const hasV5Data = localStorage.getItem(`soccer_predictor_v5_${currentUserId}`) === 'true';

    if (finalSaved && hasV5Data) {
      try {
        const parsed = JSON.parse(finalSaved);
        // Reset old data to initialize the full 33 team world cup roster
        const isOldData = parsed.length < 33 || parsed.some((t: any) => t.id === 'team-real-madrid');
        if (isOldData) {
          setTeams(INITIAL_TEAMS);
          localStorage.setItem(storageKey, JSON.stringify(INITIAL_TEAMS));
          localStorage.setItem(`soccer_predictor_v5_${currentUserId}`, 'true');
        } else {
          // Dynamic update of logo urls & match records
          const updatedWithFlags = parsed.map((t: Team) => {
            const correspondingInitial = INITIAL_TEAMS.find(it => it.id === t.id);
            if (correspondingInitial) {
              return {
                ...t,
                logoUrl: correspondingInitial.logoUrl,
                matchHistory: correspondingInitial.matchHistory,
                recentForm: correspondingInitial.recentForm,
                recentGoalsScored: correspondingInitial.recentGoalsScored,
                recentGoalsConceded: correspondingInitial.recentGoalsConceded,
                recentForm12: correspondingInitial.recentForm12,
                recentGoalsScored12: correspondingInitial.recentGoalsScored12,
                recentGoalsConceded12: correspondingInitial.recentGoalsConceded12,
                wins: correspondingInitial.wins,
                draws: correspondingInitial.draws,
                losses: correspondingInitial.losses,
                goalsFor: correspondingInitial.goalsFor,
                goalsAgainst: correspondingInitial.goalsAgainst,
                matchesPlayed: correspondingInitial.matchesPlayed,
                fifaRankingPoints: t.fifaRankingPoints || correspondingInitial.fifaRankingPoints || 1500
              };
            }
            return {
              ...t,
              logoUrl: getFlagUrl(t.name, t.id),
              fifaRankingPoints: t.fifaRankingPoints || 1500
            };
          });

          // Merge any missing teams
          const mergedTeams = [...updatedWithFlags];
          INITIAL_TEAMS.forEach((initTeam) => {
            if (!mergedTeams.some(t => t.id === initTeam.id)) {
              mergedTeams.push(initTeam);
            }
          });

          setTeams(mergedTeams);
          localStorage.setItem(storageKey, JSON.stringify(mergedTeams));
        }
      } catch (e) {
        console.error("Error loading user teams, falling back to initial.", e);
        setTeams(INITIAL_TEAMS);
        localStorage.setItem(storageKey, JSON.stringify(INITIAL_TEAMS));
        localStorage.setItem(`soccer_predictor_v5_${currentUserId}`, 'true');
      }
    } else {
      setTeams(INITIAL_TEAMS);
      localStorage.setItem(storageKey, JSON.stringify(INITIAL_TEAMS));
      localStorage.setItem(`soccer_predictor_v5_${currentUserId}`, 'true');
    }
  }, [currentUserId]);

  // Sync teams to localStorage for active user
  const syncTeams = (newTeams: Team[]) => {
    setTeams(newTeams);
    if (currentUserId) {
      localStorage.setItem(`soccer_predictor_teams_${currentUserId}`, JSON.stringify(newTeams));
      // Keep fallback sync for backwards compatibility of primary user
      if (currentUserId === 'user-default') {
        localStorage.setItem('soccer_predictor_teams', JSON.stringify(newTeams));
      }
    }
  };

  const handleCreateTeam = (newTeam: Team) => {
    const updated = [...teams, newTeam];
    syncTeams(updated);
    setActiveTab('manager');
  };

  const handleUpdateTeam = (updatedTeam: Team) => {
    const updated = teams.map(t => t.id === updatedTeam.id ? updatedTeam : t);
    syncTeams(updated);
  };

  const handleDeleteTeam = (teamId: string) => {
    const filtered = teams.filter(t => t.id !== teamId);
    syncTeams(filtered);
  };

  // User Administration Operations
  const handleRegisterUser = (username: string, avatarColor: string, password?: string) => {
    if (!username.trim()) return;
    const isVincentrani = username.trim().toLowerCase() === 'vincentrani';
    const finalPassword = isVincentrani ? 'U37183718u' : (password || undefined);

    const newId = `user-${Date.now()}`;
    const newUser: LocalUser = {
      id: newId,
      username: username.trim(),
      password: finalPassword,
      isAdmin: isVincentrani,
      createdAt: new Date().toISOString(),
      avatarColor
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('soccer_predictor_users', JSON.stringify(updatedUsers));

    // Switch to new user instantly
    setCurrentUserId(newId);
    localStorage.setItem('soccer_predictor_current_user_id', newId);
    
    // Clear registration inputs
    setNewUsername('');
    setNewPassword('');
    setSelectedColor(AVATAR_COLORS[0]);
  };

  const handleSelectUser = (user: LocalUser) => {
    if (user.password) {
      // Requerir autenticación
      setUserToAuthenticate(user);
      setLoginPassword('');
      setAuthError('');
    } else {
      // Cambiar directamente
      setCurrentUserId(user.id);
      localStorage.setItem('soccer_predictor_current_user_id', user.id);
      setShowUserModal(false);
    }
  };

  const handleVerifyPassword = () => {
    if (!userToAuthenticate) return;
    if (loginPassword === userToAuthenticate.password) {
      setCurrentUserId(userToAuthenticate.id);
      localStorage.setItem('soccer_predictor_current_user_id', userToAuthenticate.id);
      setUserToAuthenticate(null);
      setLoginPassword('');
      setAuthError('');
      setShowUserModal(false);
    } else {
      setAuthError('Contraseña incorrecta. Por favor, inténtalo de nuevo.');
    }
  };

  const handleDeleteUser = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (id === 'user-default' || id === 'user-admin-vincentrani') {
      return; // No se puede eliminar el usuario principal o el administrador vincentrani
    }

    const filtered = users.filter(u => u.id !== id);
    setUsers(filtered);
    localStorage.setItem('soccer_predictor_users', JSON.stringify(filtered));

    // Delete custom local storage data
    localStorage.removeItem(`soccer_predictor_teams_${id}`);
    localStorage.removeItem(`soccer_predictor_v5_${id}`);

    if (currentUserId === id) {
      setCurrentUserId('user-default');
      localStorage.setItem('soccer_predictor_current_user_id', 'user-default');
    }
  };

  const currentUser = users.find(u => u.id === currentUserId) || users[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Sidebar Navigation - Desktop */}
      <aside className="hidden md:flex w-24 bg-slate-900 border-r border-slate-800 flex-col items-center py-8 gap-10 shrink-0">
        {/* Brand App Icon/Initial */}
        <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-slate-950 font-display font-extrabold text-2xl shadow-[0_0_15px_rgba(16,185,129,0.4)] animate-float">
          ⚽
        </div>
        
        {/* Sidebar Nav Icons */}
        <nav className="flex flex-col gap-6 w-full px-3">
          <button
            onClick={() => setActiveTab('simulator')}
            title="Simular Partido"
            className={`p-3.5 rounded-xl cursor-pointer flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab === 'simulator'
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.3)] font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-[9px] mt-0.5 tracking-tight">Simulador</span>
          </button>

          <button
            onClick={() => setActiveTab('manager')}
            title="Gestionar Datos"
            className={`p-3.5 rounded-xl cursor-pointer flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab === 'manager'
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.3)] font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <Database className="w-5 h-5" />
            <span className="text-[9px] mt-0.5 tracking-tight">Datos</span>
          </button>

          <button
            onClick={() => setActiveTab('creator')}
            title="Crear Equipo"
            className={`p-3.5 rounded-xl cursor-pointer flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab === 'creator'
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.3)] font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span className="text-[9px] mt-0.5 tracking-tight">Crear</span>
          </button>

          <button
            onClick={() => setActiveTab('tournament')}
            title="Crear Torneo"
            className={`p-3.5 rounded-xl cursor-pointer flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab === 'tournament'
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.3)] font-bold'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <Trophy className="w-5 h-5" />
            <span className="text-[9px] mt-0.5 tracking-tight">Torneo</span>
          </button>
        </nav>
        
        {/* Profile/User Selector in Desktop Sidebar */}
        <div className="mt-auto flex flex-col items-center gap-4 w-full px-2">
          <button
            onClick={() => setShowUserModal(true)}
            className="w-10 h-10 rounded-xl border border-slate-850 flex items-center justify-center transition-all duration-200 hover:border-emerald-500/50 hover:bg-slate-800/50 relative group cursor-pointer"
            title="Cambiar / Registrar Perfil"
            id="sidebar-profile-btn"
          >
            <div 
              className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs text-white uppercase shadow-md transition-transform group-hover:scale-105"
              style={{ backgroundColor: currentUser?.avatarColor || '#10b981' }}
            >
              {currentUser?.username?.charAt(0) || 'U'}
            </div>
            {/* Tooltip */}
            <span className="absolute left-16 bg-slate-900 border border-slate-800 text-slate-200 text-[10px] px-2.5 py-1.5 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-2xl">
              Perfil: {currentUser?.username}
            </span>
          </button>
          
          <span className="text-[9px] font-mono text-slate-600 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded-full">v2.5</span>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header - Responsive (Mobile Nav / Branding) */}
        <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 px-4 py-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg shadow-emerald-500/10 md:hidden">
                <Trophy className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-display font-black tracking-tight text-white uppercase">
                    SIMULADOR DE PREDICCIONES <span className="text-emerald-500">SUPERCAMPEONES</span>
                  </h1>
                  <span className="hidden sm:inline-block text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-1.5 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
                    BENTO LIVE
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium">Predicciones de otro mundo</p>
              </div>
            </div>

            {/* Quick Action Buttons on header matching Bento style */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {/* User Profile Selector Badge */}
              {currentUser && (
                <button 
                  onClick={() => setShowUserModal(true)}
                  className="bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg p-1.5 flex items-center gap-2 transition-all cursor-pointer mr-1 group text-left"
                  title="Cambiar de perfil / Registrar nuevo"
                  id="header-profile-btn"
                >
                  <div 
                    className="w-7 h-7 rounded-md flex items-center justify-center font-bold text-xs text-white uppercase shadow-inner shrink-0"
                    style={{ backgroundColor: currentUser.avatarColor || '#10b981' }}
                  >
                    {currentUser.username.charAt(0)}
                  </div>
                  <div className="text-left hidden xs:block pr-1 leading-tight">
                    <span className="text-[8px] text-slate-500 font-bold block uppercase tracking-wider">Perfil</span>
                    <span className="text-xs font-bold text-slate-200 block truncate max-w-[90px]">{currentUser.username}</span>
                  </div>
                  <ChevronDown className="w-3 h-3 text-slate-500 group-hover:text-slate-300 transition-colors hidden xs:block" />
                </button>
              )}

              <button 
                onClick={() => setActiveTab('tournament')}
                className="bg-slate-800 hover:bg-slate-700 text-slate-100 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
              >
                Crear Copa
              </button>
              <button 
                onClick={() => setActiveTab('creator')}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-2 rounded-lg text-xs font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
              >
                + Nuevo Equipo
              </button>
            </div>

          </div>

          {/* Navigation Bar for Mobile View */}
          <nav className="flex md:hidden bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mt-4 w-full overflow-x-auto gap-1">
            <button
              onClick={() => setActiveTab('simulator')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                activeTab === 'simulator' 
                  ? 'bg-emerald-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Simulador</span>
            </button>

            <button
              onClick={() => setActiveTab('manager')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                activeTab === 'manager' 
                  ? 'bg-emerald-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Database className="w-3.5 h-3.5 shrink-0" />
              <span>Datos</span>
            </button>

            <button
              onClick={() => setActiveTab('creator')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                activeTab === 'creator' 
                  ? 'bg-emerald-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Settings className="w-3.5 h-3.5 shrink-0" />
              <span>Crear</span>
            </button>

            <button
              onClick={() => setActiveTab('tournament')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                activeTab === 'tournament' 
                  ? 'bg-emerald-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 shrink-0" />
              <span>Torneo</span>
            </button>
          </nav>
        </header>

        {/* 2. MAIN BODY CONTENT */}
        <main className="flex-grow max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
          
          {/* Welcome Dashboard Banner on top of Simulator (Adapted with high-contrast Bento style) */}
          {activeTab === 'simulator' && (
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl relative overflow-hidden shadow-bento-card">
              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative">
                <div className="space-y-1">
                  <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                    <span>¡Bienvenido al Panel de Predicción Inteligente!</span>
                    <span className="animate-pulse text-sm">⚽</span>
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
                    Selecciona dos clubes de nuestra base de datos para ejecutar simulaciones estadísticas de Monte Carlo mediante distribuciones de probabilidad de goles de Poisson. El motor de Inteligencia Artificial de Gemini procesará las variables en tiempo real (bajas, estado de forma de jugadores clave y noticias de últimas 24 horas) para ofrecerte un análisis táctico profundo.
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <span className="px-3 py-1.5 bg-slate-950 rounded-lg border border-slate-800 text-[10px] text-emerald-400 font-bold font-mono">
                    {teams.length} Equipos Activos
                  </span>
                  <span className="px-3 py-1.5 bg-slate-950 rounded-lg border border-slate-800 text-[10px] text-slate-400 font-bold font-mono">
                    Base de Datos Local Sync
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* CONTENIDO DE TABS */}
          <div className="animate-fade-in">
            {activeTab === 'simulator' && <Simulator teams={teams} />}
            {activeTab === 'manager' && (
              <TeamManager 
                teams={teams} 
                onUpdateTeam={handleUpdateTeam} 
                onDeleteTeam={handleDeleteTeam} 
              />
            )}
            {activeTab === 'creator' && <TeamCreator onTeamCreated={handleCreateTeam} />}
            {activeTab === 'tournament' && (
              <TournamentSimulator 
                teams={teams} 
                onUpdateTeam={handleUpdateTeam} 
              />
            )}
          </div>

        </main>

        {/* 3. APP FOOTER */}
        <footer className="border-t border-slate-900 bg-slate-950/80 px-6 py-6 text-center text-slate-500 text-xs">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-left space-y-0.5">
              <span className="font-bold text-slate-400">Simulador de Predicciones SuperCampeones</span>
              <p className="text-[10px]">Cálculos basados en simulaciones de Poisson y Redes de Lenguaje Gemini de Google.</p>
            </div>
            <div className="flex items-center gap-4 text-[10px]">
              <span className="text-slate-400 flex items-center gap-1">
                <Shield className="w-3 h-3 text-emerald-500" />
                <span>Entorno de Pruebas Seguro</span>
              </span>
              <span>|</span>
              <span>Versión 2.5 (React 19)</span>
            </div>
          </div>
        </footer>

      </div>

      {/* USER MANAGEMENT & REGISTRATION MODAL */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/80 animate-fade-in" id="user-profile-modal">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-950/40">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="text-base font-bold text-white">Administrador de Perfiles Locales</h3>
                  <p className="text-[10px] text-slate-500">Múltiples bases de datos independientes</p>
                </div>
              </div>
              <button 
                onClick={() => setShowUserModal(false)}
                className="p-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
                id="close-profile-modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content (Scrollable) */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* Informative text */}
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 space-y-1.5">
                <span className="text-[10px] font-bold text-emerald-400 tracking-wide uppercase font-mono">¿Cómo funciona?</span>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Cada usuario registrado obtiene una <strong>base de datos de simulación local totalmente privada</strong>. Tus customizaciones de equipos, fichas de jugadores, lesiones, tácticas e historiales no interferirán con los de otros usuarios. ¡Cambia de perfil al instante para experimentar de forma aislada!
                </p>
              </div>

              {/* Profiles List */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Perfiles Registrados ({users.length})</h4>
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {users.map((u) => {
                    const isActive = u.id === currentUserId;
                    return (
                      <div 
                        key={u.id}
                        onClick={() => {
                          handleSelectUser(u);
                        }}
                        className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer group ${
                          isActive 
                            ? 'bg-slate-950 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.05)]' 
                            : 'bg-slate-950/30 border-slate-800/80 hover:bg-slate-950/60 hover:border-slate-700'
                        }`}
                        id={`profile-item-${u.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm uppercase shadow-sm"
                            style={{ backgroundColor: u.avatarColor }}
                          >
                            {u.username.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-slate-200">{u.username}</span>
                              {isActive && (
                                <span className="flex items-center gap-0.5 text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
                                  Activo
                                </span>
                              )}
                              {u.password && (
                                <span className="text-[9px] bg-slate-900 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded font-mono font-bold uppercase">
                                  🔒 Protegido
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-500">
                              {u.isAdmin ? 'Administrador' : 'Entrenador'} • Registrado el {new Date(u.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {isActive ? (
                            <UserCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            u.id !== 'user-default' && u.id !== 'user-admin-vincentrani' && (
                              <button
                                onClick={(e) => handleDeleteUser(u.id, e)}
                                className="p-1.5 bg-slate-900 hover:bg-red-950 border border-slate-800 hover:border-red-900 rounded-lg text-slate-400 hover:text-red-400 transition-all cursor-pointer opacity-100 sm:opacity-0 group-hover:opacity-100 focus:opacity-100"
                                title="Eliminar usuario"
                                id={`delete-profile-${u.id}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Password Challenge Modal/Overlay Block inside scroll */}
              {userToAuthenticate ? (
                <div className="bg-slate-950 border border-amber-500/20 rounded-xl p-4 space-y-4 shadow-lg animate-fade-in" id="password-challenge-card">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-amber-400">Verificación de Contraseña Requerida</h4>
                      <p className="text-[10px] text-slate-400">El perfil de <strong>{userToAuthenticate.username}</strong> está protegido con contraseña.</p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9px] text-slate-500 font-bold uppercase">Ingresa la contraseña de acceso</label>
                    <input 
                      type="password"
                      autoFocus
                      required
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        setAuthError('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleVerifyPassword();
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
                      id="login-password-input"
                    />
                    {authError && (
                      <p className="text-[10px] text-rose-400 font-bold font-mono">{authError}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleVerifyPassword}
                      className="flex-1 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-lg text-[11px] cursor-pointer transition-all shadow-[0_4px_12px_rgba(245,158,11,0.2)]"
                      id="verify-password-btn"
                    >
                      Verificar Acceso
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setUserToAuthenticate(null);
                        setLoginPassword('');
                        setAuthError('');
                      }}
                      className="py-1.5 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[11px] text-slate-300 font-bold cursor-pointer transition-all"
                      id="cancel-verify-btn"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                /* Create New User Section */
                <div className="border-t border-slate-800/60 pt-5 space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Crear Nuevo Perfil</h4>
                    <p className="text-[10px] text-slate-500">Completa el formulario para registrar un nuevo entorno local autónomo.</p>
                  </div>

                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (newUsername.trim()) {
                        handleRegisterUser(newUsername, selectedColor, newPassword);
                      }
                    }}
                    className="space-y-3.5"
                  >
                    <div className="space-y-1.5">
                      <label className="block text-[10px] text-slate-400 font-bold uppercase">Nombre del Usuario / Entrenador</label>
                      <input 
                        type="text"
                        required
                        placeholder="Ej. DT Carlos, Predictor F.C."
                        maxLength={20}
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                        id="input-new-profile-name"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="block text-[10px] text-slate-400 font-bold uppercase">Contraseña de Acceso (Opcional)</label>
                        {newUsername.trim().toLowerCase() === 'vincentrani' && (
                          <span className="text-[8px] bg-emerald-500/15 text-emerald-400 font-mono font-bold px-1 rounded uppercase">Administrador Auto-Preset</span>
                        )}
                      </div>
                      <input 
                        type="password"
                        placeholder={newUsername.trim().toLowerCase() === 'vincentrani' ? "U37183718u" : "Deja vacío si no deseas contraseña"}
                        disabled={newUsername.trim().toLowerCase() === 'vincentrani'}
                        value={newUsername.trim().toLowerCase() === 'vincentrani' ? 'U37183718u' : newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 disabled:opacity-60 transition-colors"
                        id="input-new-profile-password"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] text-slate-400 font-bold uppercase">Color de Avatar Distintivo</label>
                      <div className="flex items-center gap-2">
                        {AVATAR_COLORS.map((color) => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => setSelectedColor(color)}
                            className="w-7 h-7 rounded-full border-2 transition-transform cursor-pointer relative flex items-center justify-center hover:scale-110 active:scale-95"
                            style={{ 
                              backgroundColor: color,
                              borderColor: selectedColor === color ? 'white' : 'transparent'
                            }}
                            id={`avatar-color-btn-${color.replace('#', '')}`}
                          >
                            {selectedColor === color && (
                              <span className="w-1.5 h-1.5 bg-white rounded-full" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!newUsername.trim()}
                      className="w-full py-2 px-3 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 rounded-lg text-xs font-bold shadow-[0_4px_12px_rgba(16,185,129,0.2)] hover:shadow-[0_4px_16px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      id="submit-new-profile-btn"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Registrar e Iniciar Sesión</span>
                    </button>
                  </form>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
