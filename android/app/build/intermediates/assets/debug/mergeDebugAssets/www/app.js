'use strict';

// ---------------------------------------------------------------------------
// Ícones (SVG traçado, 24x24, herdam a cor do elemento pai)
// ---------------------------------------------------------------------------

const ICONS = {
  maleta:    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18"/>',
  formatura: '<path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5"/>',
  halter:    '<path d="M6.5 7.5v9M3.5 10v4M17.5 7.5v9M20.5 10v4M6.5 12h11"/>',
  caminhada: '<circle cx="12.5" cy="4.2" r="1.9"/><path d="M12.8 6.6l-1.6 5 2.8 2.2.9 5.2"/><path d="M11.2 11.6L8.6 15.6 8.2 20"/><path d="M12.4 8.4l3.4 2.2M12.1 8.4L9.2 10.4"/>',
  bola:      '<circle cx="12" cy="12" r="9"/><path d="M12 7l3.2 2.3-1.2 3.8h-4L8.8 9.3z"/><path d="M12 3v4M4.8 9.6l4 .3M19.2 9.6l-4 .3M8 20l1.9-6.9M16 20l-1.9-6.9"/>',
  livro:     '<path d="M12 7c-1.8-1.6-4.3-2.2-8-2v12c3.7-.2 6.2.4 8 2 1.8-1.6 4.3-2.2 8-2V5c-3.7-.2-6.2.4-8 2z"/><path d="M12 7v12"/>',
  filme:     '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7.5 5v14M16.5 5v14M3 12h18M3 8.5h4.5M3 15.5h4.5M16.5 8.5H21M16.5 15.5H21"/>',
  controle:  '<rect x="2" y="8" width="20" height="9" rx="4.5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16.3" cy="11.8" r=".95" fill="currentColor" stroke="none"/><circle cx="18.4" cy="13.8" r=".95" fill="currentColor" stroke="none"/>',
  nota:      '<path d="M9 17.5V6.2l11-2.2v11.5"/><circle cx="6.5" cy="17.5" r="2.6"/><circle cx="17.5" cy="15.5" r="2.6"/>',
  casa:      '<path d="M3 11l9-7 9 7"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5h4v5"/>',
  pessoas:   '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.9M17.5 14.9c2.1.7 3.5 2.4 3.5 5.1"/>',
  coracao:   '<path d="M12 20.5S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8c0 5.8-8.5 11.3-8.5 11.3z"/>',
  aviao:     '<path d="M21.5 3.2L2.8 10.4l6.6 2.6 2.6 6.6z"/><path d="M21.5 3.2L9.4 13"/>',
  sacola:    '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/>',
  panela:    '<path d="M4 10h14v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M18 11.5h2.3a1.8 1.8 0 0 1 0 3.6H18"/><path d="M7.5 6.8c0-1 1-1.5 1-2.6M11 6.8c0-1 1-1.5 1-2.6M14.5 6.8c0-1 1-1.5 1-2.6"/>',
  brilho:    '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18 15l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/>',
  lotus:     '<path d="M12 20c-4.5 0-8-2.6-8-2.6 1.6-2.3 4-3 4-3s-1.5-3 0-6.4c2 .6 3.4 2.4 4 3.6.6-1.2 2-3 4-3.6 1.5 3.4 0 6.4 0 6.4s2.4.7 4 3c0 0-3.5 2.6-8 2.6z"/>',
  lua:       '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  sol:       '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/>',
  cafe:      '<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 9.5h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 2.5V5M12 2.5V5"/>',
  pata:      '<circle cx="6.3" cy="11" r="2"/><circle cx="10.4" cy="7.4" r="2.1"/><circle cx="15" cy="7.4" r="2.1"/><circle cx="18.5" cy="11.6" r="2"/><path d="M12.6 12.4c2.6 0 4.7 2.1 4.7 4.3 0 1.9-1.5 3-3.2 3-1 0-1.3-.4-2.4-.4s-1.4.4-2.4.4c-1.7 0-3.2-1.1-3.2-3 0-2.2 2.1-4.3 4.7-4.3z"/>',
  bicicleta: '<circle cx="5.5" cy="17" r="3.4"/><circle cx="18.5" cy="17" r="3.4"/><path d="M5.5 17l4.2-8h4.6l-3.8 8h8"/><path d="M14.3 9l-1.4-3h-2.2"/>',
  carro:     '<path d="M3.2 16v-3.2l2.2-4.9A1.5 1.5 0 0 1 6.8 7h10.4a1.5 1.5 0 0 1 1.4.9l2.2 4.9V16"/><path d="M3.2 13.2h17.6"/><circle cx="7.4" cy="16.4" r="1.7"/><circle cx="16.6" cy="16.4" r="1.7"/>',
  camera:    '<rect x="2.5" y="7" width="19" height="13" rx="2.5"/><circle cx="12" cy="13.5" r="3.8"/><path d="M8.5 7L10 4.5h4L15.5 7"/>',
  pincel:    '<path d="M3 21c0-2 .5-3.5 2-5 1.2-1.2 3.2-1 4.2 0s1.2 3-.1 4.2C7.6 21.5 5 21 3 21z"/><path d="M9.2 14.6L18.5 5a2.1 2.1 0 0 1 3 3l-9.6 9.3"/>',
  microfone: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3.5M8.5 21.5h7"/>',
  codigo:    '<path d="M8.5 8.5L4 12l4.5 3.5M15.5 8.5L20 12l-4.5 3.5M13.5 5l-3 14"/>',
  lapis:     '<path d="M4 20l.9-4L16.4 4.5a2.2 2.2 0 0 1 3.1 3.1L8 19.1z"/><path d="M14.5 6.5l3 3"/>',
  celular:   '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M10 18.5h4"/>',
  praia:     '<circle cx="17.5" cy="5.5" r="2.6"/><path d="M2 16c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2"/><path d="M2 11c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2"/>',
  montanha:  '<path d="M2 19l6.5-11L13 15l2.5-4L22 19z"/>',
  planta:    '<path d="M12 21v-8"/><path d="M12 13c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6z"/><path d="M12 16c-3.3 0-6-2.2-6-5 3.3 0 6 2.2 6 5z"/>',
  saude:     '<path d="M2.5 12.5h4l2-4.5 3 9 2.5-6 1.8 3h5.7"/>',
  agua:      '<path d="M12 3.5s6 6.3 6 10a6 6 0 0 1-12 0c0-3.7 6-10 6-10z"/>',
  presente:  '<rect x="3" y="9" width="18" height="11.5" rx="1.5"/><path d="M2 9h20M12 9v11.5"/><path d="M12 9S10.5 4 8 4a2.5 2.5 0 0 0 0 5M12 9s1.5-5 4-5a2.5 2.5 0 0 1 0 5"/>',
  dinheiro:  '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><circle cx="6" cy="12" r=".9" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r=".9" fill="currentColor" stroke="none"/>',
  estrela:   '<path d="M12 3l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17.1 6.4 20.2l1.3-6.3L3 9.6l6.3-.7z"/>',
  trofeu:    '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5.5H4.5v1.8a3.2 3.2 0 0 0 3.2 3.2M17 5.5h2.5v1.8a3.2 3.2 0 0 1-3.2 3.2"/><path d="M12 14v3.5M8.5 20.5h7l-.8-3h-5.4z"/>',
  relogio:   '<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.5 2.5"/>',
  chuva:     '<path d="M7 15.5a4.5 4.5 0 0 1 .6-9 6 6 0 0 1 11.2 1.6 3.9 3.9 0 0 1-.8 7.4"/><path d="M8.5 18l-1 2.5M12 18l-1 2.5M15.5 18l-1 2.5"/>',
  fogo:      '<path d="M12 21c3.9 0 6.5-2.6 6.5-6 0-4.5-4-6-4-10.5-3 1.5-5 4-5 6.5-1-.5-1.5-1.5-1.5-3-1.7 1.7-2.5 4-2.5 7 0 3.4 2.6 6 6.5 6z"/>',
  chat:      '<path d="M20.5 12a7.5 7.5 0 0 1-10.8 6.7L4 20.5l1.4-5.4A7.5 7.5 0 1 1 20.5 12z"/>',
};

const ICON_IDS = Object.keys(ICONS);
const FALLBACK_ICON = 'estrela';

function icon(id, size = 24) {
  const inner = ICONS[id] || ICONS[FALLBACK_ICON];
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" ` +
    `stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

// As conquistas mantêm os ícones antigos nos dados exportados, mas a interface
// usa uma família vetorial própria e coerente em qualquer sistema operacional.
function badgeIcon(id, size = 44) {
  const categories = {
    journal: ['first_entry', 'getting_started', 'habitual', 'dedicated', 'committed', 'passionate', 'insightful'],
    route: ['week_warrior', 'month_master', 'year_survivor'],
    context: ['level5_master', 'activity_variety'],
    reflection: ['emotion_master', 'note_writer'],
    time: ['early_bird', 'night_owl'],
    calendar: ['perfect_month'],
    title: ['title'],
  };
  const category = Object.entries(categories).find(([, ids]) => ids.includes(id))?.[0] || 'title';
  const glyphs = {
    journal: '<path d="M9 8.5h7.5A2.5 2.5 0 0 1 19 11v8.5H9A3.5 3.5 0 0 1 5.5 16V9.5A3.5 3.5 0 0 1 9 6h8v3"/><path d="M9 8.5A3.5 3.5 0 0 0 5.5 12"/><path d="M9 13h6M9 16h4"/>',
    route: '<path d="M7 18c0-4 4-3.5 4-7s6-2.5 6-6"/><circle cx="7" cy="18" r="2" fill="currentColor" stroke="none"/><circle cx="11" cy="11" r="1.7"/><path d="M15 5h4M17 3v4"/>',
    context: '<circle cx="12" cy="12" r="2.4"/><path d="M12 5.2c2.2 0 4 1.8 4 4M18.8 12c0 2.2-1.8 4-4 4M12 18.8c-2.2 0-4-1.8-4-4M5.2 12c0-2.2 1.8-4 4-4"/><circle cx="12" cy="4.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="19.5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="19.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
    reflection: '<path d="M12 4.5l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z"/>',
    time: '<circle cx="12" cy="12" r="7.5"/><path d="M12 8v4.5l3 1.8"/><path d="M7 4.5L5 6.2M17 4.5l2 1.7"/>',
    calendar: '<rect x="5" y="6.5" width="14" height="13" rx="3"/><path d="M8.5 4.5v4M15.5 4.5v4M5 10.5h14"/><path d="M9 14l2 2 4-4"/>',
    title: '<path d="M12 4.5l2.1 4.2 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7z"/>',
  };
  const safeSize = Number.isFinite(Number(size)) ? Number(size) : 44;
  return `<svg class="badge-svg badge-${category}" viewBox="0 0 24 24" width="${safeSize}" height="${safeSize}" ` +
    `fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ` +
    `aria-hidden="true" focusable="false"><rect class="badge-bg" x="1" y="1" width="22" height="22" rx="7" ` +
    `fill="currentColor" opacity=".12" stroke="none"/><g class="badge-glyph">${glyphs[category]}</g></svg>`;
}

// ---------------------------------------------------------------------------
// Humores
// ---------------------------------------------------------------------------

const DARK = '#181530';

// Os cinco grupos são fixos: definem o valor do humor nas médias e no gráfico.
// Já os humores em si (nome, cor, rosto) são criados e editados pelo usuário.
const GRUPOS = {
  5: { nome: 'incrível', cor: '#2fc2ad' },
  4: { nome: 'bem',      cor: '#96c93f' },
  3: { nome: 'normal',   cor: '#8c7ae6' },
  2: { nome: 'mal',      cor: '#f2994a' },
  1: { nome: 'horrível', cor: '#ef5350' },
};

const NIVEIS = [5, 4, 3, 2, 1];

const DEFAULT_MOODS = [
  { id: 'incrivel', name: 'incrível', color: '#2fc2ad', level: 5, face: 5 },
  { id: 'bem',      name: 'bem',      color: '#96c93f', level: 4, face: 4 },
  { id: 'normal',   name: 'normal',   color: '#8c7ae6', level: 3, face: 3 },
  { id: 'mal',      name: 'mal',      color: '#f2994a', level: 2, face: 2 },
  { id: 'horrivel', name: 'horrível', color: '#ef5350', level: 1, face: 1 },
];

const PALETA = [
  '#2fc2ad', '#3dd6a0', '#96c93f', '#c9d93f', '#f2c94c', '#f2994a',
  '#ef5350', '#e0578f', '#b06ae0', '#8c7ae6', '#6c8ae6', '#4aa8e0',
  '#4ad0e0', '#7ad6a8', '#c4a35a', '#9aa0b5', '#e07a4a', '#d64c9a',
];

const FACES = [5, 4, 3, 2, 1];

const DEFAULT_ACTIVITIES = [
  { id: 'trabalho',  name: 'trabalho',    icon: 'maleta' },
  { id: 'estudo',    name: 'estudo',      icon: 'formatura' },
  { id: 'exercicio', name: 'exercício',   icon: 'halter' },
  { id: 'caminhada', name: 'caminhada',   icon: 'caminhada' },
  { id: 'esporte',   name: 'esporte',     icon: 'bola' },
  { id: 'leitura',   name: 'leitura',     icon: 'livro' },
  { id: 'filmes',    name: 'filmes',      icon: 'filme' },
  { id: 'jogos',     name: 'jogos',       icon: 'controle' },
  { id: 'musica',    name: 'música',      icon: 'nota' },
  { id: 'familia',   name: 'família',     icon: 'casa' },
  { id: 'amigos',    name: 'amigos',      icon: 'pessoas' },
  { id: 'encontro',  name: 'encontro',    icon: 'coracao' },
  { id: 'viagem',    name: 'viagem',      icon: 'aviao' },
  { id: 'compras',   name: 'compras',     icon: 'sacola' },
  { id: 'cozinhar',  name: 'cozinhar',    icon: 'panela' },
  { id: 'limpeza',   name: 'limpeza',     icon: 'brilho' },
  { id: 'meditacao', name: 'meditação',   icon: 'lotus' },
  { id: 'dormir',    name: 'dormir cedo', icon: 'lua' },
];

const KEYS = {
  entries: 'diares.entries',
  moods: 'diares.moods',
  activities: 'diares.activities',
  theme: 'diares.theme',
  goals: 'diares.goals',
  reminder: 'diares.reminder',
  totalXp: 'diares.totalXp',
  achievements: 'diares.achievements',
  dailyMissions: 'diares.dailyMissions',
  unlockedRewards: 'diares.unlockedRewards',
  personalRecords: 'diares.personalRecords',
};

const ACHIEVEMENTS = [
  { id: 'first_entry', name: 'Primeiro Momento', description: 'Guarde seu primeiro registro', icon: '📝', rarity: 'common', xpReward: 10 },
  { id: 'getting_started', name: 'Novos Capítulos', description: 'Reúna 5 registros', icon: '🚀', rarity: 'common', xpReward: 25 },
  { id: 'habitual', name: 'Dez Perspectivas', description: 'Reúna 10 registros', icon: '📅', rarity: 'common', xpReward: 50 },
  { id: 'dedicated', name: 'Coleção em Curso', description: 'Reúna 30 registros', icon: '💪', rarity: 'rare', xpReward: 100 },
  { id: 'committed', name: 'Caderno Vivo', description: 'Reúna 50 registros', icon: '🎯', rarity: 'rare', xpReward: 150 },
  { id: 'passionate', name: 'Cem Momentos', description: 'Reúna 100 registros', icon: '❤️', rarity: 'epic', xpReward: 300 },
  { id: 'insightful', name: 'Arquivo de Vivências', description: 'Reúna 200 registros', icon: '🧠', rarity: 'epic', xpReward: 500 },
  { id: 'week_warrior', name: 'Semana Presente', description: 'Registre em 4 dias dos últimos 7', icon: '⚔️', rarity: 'rare', xpReward: 75 },
  { id: 'month_master', name: 'Mês Acompanhado', description: 'Registre em 15 dias dos últimos 30', icon: '👑', rarity: 'epic', xpReward: 200 },
  { id: 'level5_master', name: 'Contextos Presentes', description: 'Adicione contexto ou atividade em 10 registros', icon: '⭐', rarity: 'rare', xpReward: 100 },
  { id: 'early_bird', name: 'Manhã Registrada', description: 'Guarde 10 registros antes das 7h', icon: '🌅', rarity: 'rare', xpReward: 75 },
  { id: 'night_owl', name: 'Noite Registrada', description: 'Guarde 10 registros depois das 22h', icon: '🦉', rarity: 'rare', xpReward: 75 },
  { id: 'emotion_master', name: 'Semana em Perspectiva', description: 'Escreva 5 reflexões em uma semana', icon: '🎭', rarity: 'epic', xpReward: 150 },
  { id: 'activity_variety', name: 'Mapa de Contextos', description: 'Registre 10 atividades diferentes', icon: '🧭', rarity: 'rare', xpReward: 100 },
  { id: 'note_writer', name: 'Reflexões Escritas', description: 'Escreva notas em 50 registros', icon: '✍️', rarity: 'rare', xpReward: 125 },
  { id: 'perfect_month', name: 'Mês em Perspectiva', description: 'Registre em 20 dias de um mesmo mês', icon: '🏆', rarity: 'legendary', xpReward: 500 },
  { id: 'year_survivor', name: 'Ano de Presença', description: 'Reúna registros em 180 dias ao longo de um ano', icon: '🎖️', rarity: 'legendary', xpReward: 1000 },
];

const DAILY_MISSIONS = [
  {
    id: 'register_today',
    name: 'Um momento de hoje',
    description: 'Registre como este momento está chegando',
    xpReward: 25,
    check: () => {
      const today = todayISO();
      return state.entries.some(e => e.date === today);
    }
  },
  {
    id: 'activity_combo',
    name: 'Contexto presente',
    description: 'Adicione pelo menos um contexto ou atividade',
    xpReward: 20,
    check: () => state.entries.some(entry => entry.date === todayISO()
      && Array.isArray(entry.activities) && entry.activities.length >= 1)
  },
  {
    id: 'note_writer',
    name: 'Pausa para refletir',
    description: 'Escreva uma reflexão com pelo menos 12 caracteres',
    xpReward: 20,
    check: () => state.entries.some(entry => entry.date === todayISO()
      && typeof entry.note === 'string' && entry.note.trim().length >= 12)
  },
  {
    id: 'weekly_reflection',
    name: 'Ritmo da semana',
    description: 'Reveja a semana ou registre em 3 dias diferentes nos últimos 7',
    xpReward: 15,
    check: () => distinctEntryDaysInLast(7) >= 3
  }
];

const LEVEL_REWARDS = {
  3: { 
    perk: 'basic_themes', 
    name: 'Primeira estação', 
    description: 'Um marco simbólico para o começo da sua rota',
    unlocked: false
  },
  5: { 
    perk: 'activity_insights', 
    name: 'Olhar atento', 
    description: 'Cinco níveis observando momentos e contextos',
    unlocked: false
  },
  8: { 
    perk: 'mood_patterns', 
    name: 'Ritmo próprio', 
    description: 'Sua jornada ganha forma no seu próprio tempo',
    unlocked: false
  },
  10: { 
    perk: 'custom_backup', 
    name: 'Horizonte aberto', 
    description: 'Dez níveis compondo o seu mapa emocional',
    unlocked: false
  },
  15: { 
    perk: 'advanced_stats', 
    name: 'Mapa em expansão', 
    description: 'Mais momentos para enxergar sua trajetória',
    unlocked: false
  },
  20: { 
    perk: 'export_options', 
    name: 'Caminho consistente', 
    description: 'Vinte níveis de presença, sem cobrar perfeição',
    unlocked: false
  },
  25: {
    perk: 'custom_icons',
    name: 'Memória viva',
    description: 'Um arquivo afetivo construído passo a passo',
    unlocked: false
  },
  30: {
    perk: 'ai_insights',
    name: 'Rota autoral',
    description: 'Sua história, seus padrões e o seu ritmo',
    unlocked: false
  }
};

const LEVEL_TITLES = {
  1: 'Primeiros Passos',
  5: 'Observador do Cotidiano',
  10: 'Cartógrafo de Momentos',
  15: 'Colecionador de Perspectivas',
  20: 'Guardião do Cotidiano',
  25: 'Arquivo Vivo',
  30: 'Memória em Movimento'
};

const RARITY_STYLES = {
  common: { color: 'var(--muted)', glow: 'color-mix(in srgb, var(--muted) 28%, transparent)', label: 'Comum' },
  rare: { color: 'var(--secondary)', glow: 'color-mix(in srgb, var(--secondary) 28%, transparent)', label: 'Raro' },
  epic: { color: 'var(--accent)', glow: 'color-mix(in srgb, var(--accent) 28%, transparent)', label: 'Épico' },
  legendary: { color: 'var(--reward)', glow: 'color-mix(in srgb, var(--reward) 28%, transparent)', label: 'Lendário' }
};

const TAB_TITLES = {
  entries: 'Início',
  stats: 'Insights',
  calendar: 'Calendário',
  more: 'Você',
};

// ---------------------------------------------------------------------------
// Persistência
// ---------------------------------------------------------------------------

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function isValidEntry(e) {
  return e && typeof e === 'object'
    && typeof e.id === 'string'
    && /^\d{4}-\d{2}-\d{2}$/.test(e.date || '')
    && (typeof e.mood === 'string' ? !!e.mood : Number.isFinite(e.mood) && e.mood >= 1 && e.mood <= 5);
}

// Um backup adulterado pode trazer `activities` como texto ou objeto. Sem isso,
// `e.activities.includes(...)` quebraria a renderização em todo boot, já que o
// dado fica salvo. Normaliza para um array de ids no momento em que entra.
function normalizarEntrada(e) {
  const acts = Array.isArray(e.activities)
    ? e.activities.filter(a => typeof a === 'string')
    : [];
  return {
    ...e,
    activities: acts,
    time: /^\d{2}:\d{2}$/.test(e.time || '') ? e.time : '12:00',
    note: typeof e.note === 'string' ? e.note : '',
  };
}

function isValidMood(m) {
  return m && typeof m === 'object'
    && typeof m.id === 'string' && m.id
    && typeof m.name === 'string' && m.name.trim()
    && Number.isFinite(m.level) && m.level >= 1 && m.level <= 5;
}

function nivelValido(n) {
  return Math.min(5, Math.max(1, Math.round(Number(n) || 3)));
}

function isValidActivity(a) {
  return a && typeof a === 'object'
    && typeof a.id === 'string' && a.id
    && typeof a.name === 'string' && a.name.trim();
}

function isValidGoal(g) {
  return g && typeof g === 'object'
    && typeof g.id === 'string' && g.id
    && typeof g.actId === 'string'
    && Number.isFinite(g.times) && g.times >= 1 && g.times <= 7;
}

function normalizarMood(m) {
  const level = nivelValido(m.level);
  return {
    id: m.id,
    name: String(m.name).trim(),
    color: /^#[0-9a-f]{6}$/i.test(m.color || '') ? m.color : GRUPOS[level].cor,
    level,
    face: FACES.includes(m.face) ? m.face : level,
  };
}

// Quantas entradas foram descartadas na carga por estarem corrompidas. É
// avisado ao usuário, em vez de sumir em silêncio: qualquer save posterior
// grava a lista já filtrada e a perda viraria definitiva.
let entradasDescartadas = 0;

function loadEntries() {
  const data = readJSON(KEYS.entries, []);
  if (!Array.isArray(data)) return [];
  const validas = data.filter(isValidEntry).map(normalizarEntrada);
  entradasDescartadas = data.length - validas.length;
  return validas;
}

function loadMoods() {
  const data = readJSON(KEYS.moods, null);
  if (!Array.isArray(data)) return DEFAULT_MOODS.map(m => ({ ...m }));
  const validos = data.filter(isValidMood).map(normalizarMood);
  return validos.length ? validos : DEFAULT_MOODS.map(m => ({ ...m }));
}

function loadActivities() {
  const data = readJSON(KEYS.activities, null);
  if (!Array.isArray(data) || !data.length) return DEFAULT_ACTIVITIES.map(a => ({ ...a }));
  return data.filter(isValidActivity).map(a => ({
    id: a.id,
    name: String(a.name).trim(),
    icon: ICONS[a.icon] ? a.icon : FALLBACK_ICON,
  }));
}

function loadGoals() {
  const data = readJSON(KEYS.goals, []);
  return Array.isArray(data) ? data.filter(isValidGoal) : [];
}

function loadReminder() {
  const d = readJSON(KEYS.reminder, null) || {};
  return {
    enabled: d.enabled === true,
    time: /^\d{2}:\d{2}$/.test(d.time || '') ? d.time : '21:00',
    lastFired: typeof d.lastFired === 'string' ? d.lastFired : '',
  };
}

function loadAchievements() {
  return readJSON(KEYS.achievements, []);
}

function loadTotalXp() {
  return readJSON(KEYS.totalXp, 0);
}

function loadDailyMissions() {
  const today = todayISO();
  const missionKey = `${KEYS.dailyMissions}.${today}`;
  return readJSON(missionKey, { completed: [], totalXp: 0, lastReset: today });
}

function loadUnlockedRewards() {
  return readJSON(KEYS.unlockedRewards, []);
}

function loadPersonalRecords() {
  const defaults = {
    bestStreak: 0,
    bestMonth: null,
    bestMonthEntries: 0,
    totalLevel5Days: 0,
    longestPositiveStreak: 0,
    mostEntriesInDay: 0,
    entriesWithNotes: 0,
    entriesWithContext: 0,
  };
  const stored = readJSON(KEYS.personalRecords, null);
  return stored && typeof stored === 'object' && !Array.isArray(stored)
    ? { ...defaults, ...stored }
    : defaults;
}

// Gravação tolerante a falha: se o localStorage estiver cheio ou bloqueado
// (modo privativo em alguns navegadores), avisa em vez de estourar no meio de
// um fluxo e deixar o app num estado inconsistente.
function gravar(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch (err) {
    const cheio = err && (err.name === 'QuotaExceededError'
      || err.name === 'NS_ERROR_DOM_QUOTA_REACHED');
    toast(cheio
      ? 'Armazenamento cheio. Exporte um backup e apague entradas antigas.'
      : 'Não foi possível salvar neste navegador.');
    return false;
  }
}

const save = {
  entries: () => gravar(KEYS.entries, state.entries),
  moods: () => gravar(KEYS.moods, state.moods),
  activities: () => gravar(KEYS.activities, state.activities),
  goals: () => gravar(KEYS.goals, state.goals),
  reminder: () => gravar(KEYS.reminder, state.reminder),
  totalXp: () => gravar(KEYS.totalXp, state.totalXp),
  achievements: () => gravar(KEYS.achievements, state.achievements),
  dailyMissions: () => {
    const today = todayISO();
    const missionKey = `${KEYS.dailyMissions}.${today}`;
    return gravar(missionKey, state.dailyMissions);
  },
  unlockedRewards: () => gravar(KEYS.unlockedRewards, state.unlockedRewards),
  personalRecords: () => gravar(KEYS.personalRecords, state.personalRecords),
};

// ---------------------------------------------------------------------------
// Estado
// ---------------------------------------------------------------------------

const agora = new Date();

const state = {
  entries: loadEntries(),
  moods: loadMoods(),
  activities: loadActivities(),
  goals: loadGoals(),
  reminder: loadReminder(),
  totalXp: loadTotalXp(),
  achievements: loadAchievements(),
  dailyMissions: loadDailyMissions(),
  unlockedRewards: loadUnlockedRewards(),
  personalRecords: loadPersonalRecords(),
  view: { y: agora.getFullYear(), m: agora.getMonth() },
  pxYear: agora.getFullYear(),
  tab: 'entries',
  editingId: null,
  selMood: null,     // id do humor escolhido no editor
  selActs: new Set(),
  actDraft: null,
  moodDraft: null,
  goalDraft: null,
  promptInstalar: null,
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

const THEME_PREFERENCES = new Set(['system', 'light', 'dark']);
const THEME_COLORS = { light: '#f7f8fc', dark: '#10131a' };
let themeMediaListenerBound = false;

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function readThemePreference() {
  try {
    const value = localStorage.getItem(KEYS.theme);
    return THEME_PREFERENCES.has(value) ? value : 'system';
  } catch {
    return 'system';
  }
}

function writeThemePreference(preference) {
  try {
    // A preferência de tema é deliberadamente uma string simples, não JSON.
    localStorage.setItem(KEYS.theme, preference);
    return true;
  } catch {
    toast('Não foi possível salvar o tema neste navegador.');
    return false;
  }
}

function resolveTheme(preference) {
  if (preference === 'light' || preference === 'dark') return preference;
  return typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeControls(preference, resolved) {
  const toggle = $('#themeToggle');
  if (toggle) {
    const action = resolved === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro';
    toggle.setAttribute('aria-label', action);
    toggle.title = action;
    toggle.dataset.resolvedTheme = resolved;
  }
  $$('.theme-choice[data-theme-choice]').forEach(choice => {
    const active = choice.dataset.themeChoice === preference;
    choice.classList.toggle('active', active);
    choice.setAttribute('aria-pressed', String(active));
  });
}

function applyThemePreference(preference, options = {}) {
  const normalized = THEME_PREFERENCES.has(preference) ? preference : 'system';
  const resolved = resolveTheme(normalized);
  const root = document.documentElement;
  const animate = options.animate !== false && !prefersReducedMotion();

  if (animate) {
    root.classList.add('theme-changing');
    clearTimeout(root._themeChangeTimer);
    root._themeChangeTimer = setTimeout(() => root.classList.remove('theme-changing'), 360);
  } else {
    root.classList.remove('theme-changing');
  }

  root.dataset.themePreference = normalized;
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;
  const themeMeta = $('#themeColor') || $('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', THEME_COLORS[resolved]);
  updateThemeControls(normalized, resolved);

  if (options.persist !== false) writeThemePreference(normalized);
  return resolved;
}

function toggleResolvedTheme() {
  const resolved = document.documentElement.dataset.theme || resolveTheme(readThemePreference());
  applyThemePreference(resolved === 'dark' ? 'light' : 'dark');
}

function initTheme() {
  applyThemePreference(readThemePreference(), { persist: false, animate: false });
  if (themeMediaListenerBound || typeof window.matchMedia !== 'function') return;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemThemeChange = () => {
    if (document.documentElement.dataset.themePreference === 'system') {
      applyThemePreference('system', { persist: false });
    }
  };
  if (typeof media.addEventListener === 'function') media.addEventListener('change', onSystemThemeChange);
  else if (typeof media.addListener === 'function') media.addListener(onSystemThemeChange);
  themeMediaListenerBound = true;
}

function toISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getXpForEntry(entry) {
  // Todo humor merece exatamente o mesmo reconhecimento.
  return 20;
}

function countEntriesByMoodLevel(level) {
  return state.entries.filter(e => {
    const m = moodDaEntrada(e);
    return m && m.level === level;
  }).length;
}

function checkCoreAchievements() {
  const newAchievements = [];
  for (const ach of ACHIEVEMENTS) {
    if (state.achievements.some(a => a.id === ach.id)) continue;
    let earned = false;
    switch (ach.id) {
      case 'first_entry':
        earned = state.entries.length >= 1;
        break;
      case 'getting_started':
        earned = state.entries.length >= 5;
        break;
      case 'habitual':
        earned = state.entries.length >= 10;
        break;
      case 'dedicated':
        earned = state.entries.length >= 30;
        break;
      case 'committed':
        earned = state.entries.length >= 50;
        break;
      case 'passionate':
        earned = state.entries.length >= 100;
        break;
      case 'insightful':
        earned = state.entries.length >= 200;
        break;
      case 'week_warrior':
        earned = distinctEntryDaysInLast(7) >= 4;
        break;
      case 'month_master':
        earned = distinctEntryDaysInLast(30) >= 15;
        break;
      case 'level5_master':
        earned = state.entries.filter(e => Array.isArray(e.activities) && e.activities.length > 0).length >= 10;
        break;
      default:
        // Skip extended achievements - they're handled in checkExtendedAchievements
        continue;
    }
    if (earned) {
      const achDef = ACHIEVEMENTS.find(a => a.id === ach.id);
      newAchievements.push({ 
        id: ach.id, 
        earnedAt: new Date().toISOString(),
        icon: achDef.icon,
        rarity: achDef.rarity,
        xpReward: achDef.xpReward
      });
      
      // Award XP if defined
      if (achDef.xpReward) {
        state.totalXp += achDef.xpReward;
        save.totalXp();
      }
    }
  }
  if (newAchievements.length) {
    state.achievements.push(...newAchievements);
    save.achievements();
    for (const ach of newAchievements) {
      const achDef = ACHIEVEMENTS.find(a => a.id === ach.id);
      const rarity = achDef.rarity || 'common';
      const rarityStyle = RARITY_STYLES[rarity];
      toast(`Novo marco: ${achDef.name} (${rarityStyle.label})`);
      showAchievementUnlockAnimation(achDef);
    }
  }
}

function fromISO(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function todayISO() { return toISO(new Date()); }

function addDays(d, n) {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
}

function distinctEntryDaysInLast(numberOfDays, endISO = todayISO()) {
  const safeDays = Math.max(1, Number(numberOfDays) || 1);
  const end = fromISO(endISO);
  const startISO = toISO(addDays(end, 1 - safeDays));
  return new Set(state.entries
    .filter(entry => entry.date >= startISO && entry.date <= endISO)
    .map(entry => entry.date)).size;
}

function newId() {
  return crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
}

function monthLabel(y, m) {
  const s = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(new Date(y, m, 1));
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function dayLabel(iso) {
  return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(fromISO(iso));
}

function fullDateLabel(iso) {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  }).format(fromISO(iso));
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function slugify(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function idUnico(base, usados, reserva) {
  let id = slugify(base) || reserva;
  while (usados.has(id)) id = `${slugify(base) || reserva}-${Math.random().toString(36).slice(2, 6)}`;
  return id;
}

function actById(id) {
  return state.activities.find(a => a.id === id) || null;
}

// --- Resolução de humores -------------------------------------------------
// Entradas guardam o id do humor. Dados antigos (ou backups v1/v2) guardavam
// um número de 1 a 5; esses continuam resolvendo pelo grupo correspondente.

function moodById(id) {
  return state.moods.find(m => m.id === id) || null;
}

function moodDoNivel(level) {
  const alvo = Math.min(5, Math.max(1, Math.round(level)));
  return state.moods.find(m => m.level === alvo)
    || [...state.moods].sort((a, b) =>
        Math.abs(a.level - alvo) - Math.abs(b.level - alvo))[0]
    || null;
}

function moodDaEntrada(e) {
  if (typeof e.mood === 'string') {
    const m = moodById(e.mood);
    if (m) return m;
    return moodDoNivel(3);
  }
  return moodDoNivel(e.mood);
}

function nivelDaEntrada(e) {
  const m = moodDaEntrada(e);
  if (m) return m.level;
  return typeof e.mood === 'number' ? e.mood : 3;
}

function corDoNivel(level) {
  const m = moodDoNivel(level);
  return m ? m.color : GRUPOS[Math.min(5, Math.max(1, Math.round(level)))].cor;
}

// Converte entradas antigas (mood numérico) para ids, uma única vez.
function migrarEntradas() {
  let mudou = false;
  for (const e of state.entries) {
    if (typeof e.mood === 'number') {
      const m = moodDoNivel(e.mood);
      if (m) { e.mood = m.id; mudou = true; }
    }
  }
  if (mudou) save.entries();
}

// --- Desenho das carinhas -------------------------------------------------

function faceSVG(face, color, size = 40, _rotulo = '') {
  const desenhos = {
    5: `<path d="M11.5 17 Q15 13 18.5 17"/><path d="M21.5 17 Q25 13 28.5 17"/>` +
       `<path d="M12 23 C14 30.5 26 30.5 28 23 Z" fill="${DARK}" stroke="none"/>`,
    4: `<circle cx="14.5" cy="16.5" r="2.2" fill="${DARK}" stroke="none"/><circle cx="25.5" cy="16.5" r="2.2" fill="${DARK}" stroke="none"/>` +
       `<path d="M13 23.5 Q20 30 27 23.5"/>`,
    3: `<circle cx="14.5" cy="16.5" r="2.2" fill="${DARK}" stroke="none"/><circle cx="25.5" cy="16.5" r="2.2" fill="${DARK}" stroke="none"/>` +
       `<path d="M13.5 26 L26.5 26"/>`,
    2: `<circle cx="14.5" cy="16.5" r="2.2" fill="${DARK}" stroke="none"/><circle cx="25.5" cy="16.5" r="2.2" fill="${DARK}" stroke="none"/>` +
       `<path d="M13 27.5 Q20 21.5 27 27.5"/>`,
    1: `<path d="M11.5 13.5 L16.5 16"/><path d="M28.5 13.5 L23.5 16"/>` +
       `<circle cx="14.5" cy="19.5" r="2.2" fill="${DARK}" stroke="none"/><circle cx="25.5" cy="19.5" r="2.2" fill="${DARK}" stroke="none"/>` +
       `<path d="M13 29 Q20 22.5 27 29"/>`,
  };
  const inner = desenhos[face] || desenhos[3];
  return `<svg viewBox="0 0 40 40" width="${size}" height="${size}" class="mood-svg" ` +
    `aria-hidden="true" focusable="false">` +
    `<circle cx="20" cy="20" r="19" fill="${color}"/>` +
    `<g stroke="${DARK}" stroke-width="2.4" stroke-linecap="round" fill="none">${inner}</g></svg>`;
}

function moodSVG(mood, size = 40) {
  if (!mood) return faceSVG(3, GRUPOS[3].cor, size);
  return faceSVG(mood.face, mood.color, size, mood.name);
}

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2600);
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const overlayStack = [];

function focusableElements(container) {
  return $$(FOCUSABLE_SELECTOR, container).filter(element => {
    if (element.hidden || element.closest('[hidden]')) return false;
    const style = getComputedStyle(element);
    return style.visibility !== 'hidden' && style.display !== 'none';
  });
}

function focusDialog(container, preferred = null) {
  requestAnimationFrame(() => {
    if (!container.isConnected || container.getAttribute('aria-hidden') === 'true') return;
    const target = preferred && container.contains(preferred) && !preferred.disabled
      ? preferred
      : container.querySelector('[autofocus]') || focusableElements(container)[0];
    if (target) {
      target.focus({ preventScroll: true });
      return;
    }
    if (!container.hasAttribute('tabindex')) container.setAttribute('tabindex', '-1');
    container.focus({ preventScroll: true });
  });
}

function restoreDialogFocus(previousFocus) {
  requestAnimationFrame(() => {
    if (previousFocus && previousFocus.isConnected && !previousFocus.disabled &&
        !previousFocus.closest('[aria-hidden="true"]')) {
      previousFocus.focus({ preventScroll: true });
      return;
    }
    const parentOverlay = overlayStack.at(-1);
    if (parentOverlay) focusDialog(parentOverlay);
  });
}

function trapDialogTab(event, container) {
  const focusables = focusableElements(container);
  if (!focusables.length) {
    event.preventDefault();
    focusDialog(container);
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

// Overlays deslizantes. Fechar mantém o painel visível durante a animação e
// só então o esconde de fato, sem depender do fim da transição (que não ocorre
// em abas ocultas ou com animações desligadas).
function openOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const wasOpen = el.classList.contains('open');
  const currentTop = overlayStack.at(-1);
  if (!wasOpen) el._returnFocus = document.activeElement;
  if (currentTop && currentTop !== el) currentTop.setAttribute('aria-hidden', 'true');
  const previousIndex = overlayStack.indexOf(el);
  if (previousIndex >= 0) overlayStack.splice(previousIndex, 1);
  overlayStack.push(el);
  clearTimeout(el._closeTimer);
  el.classList.remove('closing');
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  focusDialog(el);
}

function closeOverlay(id) {
  const el = document.getElementById(id);
  if (!el || !el.classList.contains('open')) return;
  const previousFocus = el._returnFocus;
  const stackIndex = overlayStack.lastIndexOf(el);
  if (stackIndex >= 0) overlayStack.splice(stackIndex, 1);
  el.classList.remove('open');
  el.classList.add('closing');
  el.setAttribute('aria-hidden', 'true');
  const parentOverlay = overlayStack.at(-1);
  if (parentOverlay) parentOverlay.setAttribute('aria-hidden', 'false');
  clearTimeout(el._closeTimer);
  el._closeTimer = setTimeout(() => el.classList.remove('closing'), 300);
  restoreDialogFocus(previousFocus);
  el._returnFocus = null;
}

function isOverlayOpen(id) {
  return document.getElementById(id).classList.contains('open');
}

function confirmDialog(msg) {
  return new Promise(resolve => {
    const modal = $('#modal');
    const previousFocus = document.activeElement;
    const parentOverlay = overlayStack.at(-1);
    if (parentOverlay) parentOverlay.setAttribute('aria-hidden', 'true');
    $('#modalMsg').textContent = msg;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    const done = v => {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      if (parentOverlay && parentOverlay.classList.contains('open')) {
        parentOverlay.setAttribute('aria-hidden', 'false');
      }
      $('#modalOk').onclick = $('#modalCancel').onclick = null;
      modal._dismiss = null;
      restoreDialogFocus(previousFocus);
      resolve(v);
    };
    modal._dismiss = () => done(false);
    $('#modalOk').onclick = () => done(true);
    $('#modalCancel').onclick = () => done(false);
    focusDialog(modal, $('#modalCancel'));
  });
}

function handleDialogKeyboard(event) {
  const modal = $('#modal');
  const activeDialog = modal && !modal.hidden ? modal : overlayStack.at(-1);
  if (!activeDialog) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    if (activeDialog === modal) modal._dismiss?.();
    else closeOverlay(activeDialog.id);
    return;
  }
  if (event.key === 'Tab') trapDialogTab(event, activeDialog);
}

function activateCustomButtonFromKeyboard(event) {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const target = event.target.closest('[role="button"][tabindex]');
  if (!target || /^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) return;
  event.preventDefault();
  target.click();
}

// ---------------------------------------------------------------------------
// Navegação entre abas
// ---------------------------------------------------------------------------

function switchTab(tab) {
  state.tab = tab;
  $$('.screen').forEach(screen => {
    const active = screen.id === `screen-${tab}`;
    screen.classList.toggle('active', active);
    screen.setAttribute('aria-hidden', String(!active));
  });
  $$('.nav-btn').forEach(button => {
    const active = button.dataset.tab === tab;
    button.classList.toggle('active', active);
    button.setAttribute('aria-controls', `screen-${button.dataset.tab}`);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  $('#topTitle').textContent = TAB_TITLES[tab];
  renderTab(tab);
}

function renderTab(tab) {
  if (tab === 'entries') renderEntries();
  else if (tab === 'stats') renderStats();
  else if (tab === 'calendar') renderCalendar();
  else if (tab === 'more') renderMore();
}

// Gamificação: nível a partir do XP total.
// Nível 1 em 0 XP; sobe 1 a cada 100 XP extras (curva leve de nível).
function nivelDoXp(xp) {
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

function xpProximoNivel(nivel) {
  const seguro = Math.max(0, Number(nivel) || 0);
  return seguro * seguro * 100;
}

function renderXpPanel() {
  const panel = $('#xpPanel');
  if (!panel) return;
  const xp = state.totalXp || 0;
  const nivel = nivelDoXp(xp);
  const prox = xpProximoNivel(nivel);
  const atual = xpProximoNivel(nivel - 1);
  const pct = Math.min(100, Math.round(((xp - atual) / (prox - atual)) * 100));
  $('#xpLevel').textContent = nivel;
  $('#xpTitle').textContent = `Nível ${nivel}`;
  $('#xpCount').textContent = `${xp} XP`;
  const xpBar = $('#xpBar');
  xpBar.style.width = `${pct}%`;
  xpBar.setAttribute('role', 'progressbar');
  xpBar.setAttribute('aria-label', `Progresso para o nível ${nivel + 1}`);
  xpBar.setAttribute('aria-valuemin', String(atual));
  xpBar.setAttribute('aria-valuemax', String(prox));
  xpBar.setAttribute('aria-valuenow', String(xp));
  xpBar.setAttribute('aria-valuetext', `${xp - atual} de ${prox - atual} XP neste nível`);
  $('#xpNext').textContent = `${prox - xp} XP para o nível ${nivel + 1}`;
  panel.hidden = false;
}

// ---------------------------------------------------------------------------
// Sistema de Missões Diárias
// ---------------------------------------------------------------------------

function checkDailyMissionsReset() {
  const today = todayISO();
  if (state.dailyMissions.lastReset !== today) {
    // Reset daily missions
    state.dailyMissions = { completed: [], totalXp: 0, lastReset: today };
    save.dailyMissions();
  }
}

function checkDailyMissions(entry) {
  checkDailyMissionsReset();
  
  for (const mission of DAILY_MISSIONS) {
    if (state.dailyMissions.completed.includes(mission.id)) continue;
    
    try {
      if (mission.check(entry)) {
        state.dailyMissions.completed.push(mission.id);
        state.dailyMissions.totalXp += mission.xpReward;
        state.totalXp += mission.xpReward;
        save.dailyMissions();
        save.totalXp();
        
        toast(`Missão completada: ${mission.name} (+${mission.xpReward} XP)`);
        showXpGainAnimation(mission.xpReward);
      }
    } catch (e) {
      console.error('Error checking mission:', mission.id, e);
    }
  }
}

function renderDailyMissions() {
  const container = $('#dailyMissionsList');
  if (!container) return;
  
  checkDailyMissionsReset();
  
  container.innerHTML = DAILY_MISSIONS.map(mission => {
    const completed = state.dailyMissions.completed.includes(mission.id);
    return `
      <div class="mission-item ${completed ? 'completed' : ''}" data-mission="${mission.id}">
        <div class="mission-checkbox">${completed ? '✓' : ''}</div>
        <div class="mission-info">
          <div class="mission-name">${mission.name}</div>
          <div class="mission-desc">${mission.description}</div>
          <div class="mission-reward">+${mission.xpReward} XP</div>
        </div>
      </div>
    `;
  }).join('');
}

// ---------------------------------------------------------------------------
// Sistema de Multiplicadores de XP
// ---------------------------------------------------------------------------

function calculateComboMultiplier(entry) {
  const hasContext = Array.isArray(entry.activities) && entry.activities.length > 0;
  const hasReflection = typeof entry.note === 'string' && entry.note.trim().length >= 12;
  let multiplier = 1;
  if (hasContext) multiplier += 0.15;
  if (hasReflection) multiplier += 0.15;
  return Math.min(multiplier, 1.3);
}

function calculateXpWithMultiplier(entry) {
  const baseXp = getXpForEntry(entry);
  const multiplier = calculateComboMultiplier(entry);
  const finalXp = Math.round(baseXp * multiplier);
  
  return {
    base: baseXp,
    multiplier: multiplier,
    final: finalXp
  };
}

function renderComboDisplay() {
  const display = $('#comboDisplay');
  if (!display) return;
  
  // Get current multiplier based on latest entry
  const latestEntry = state.entries[state.entries.length - 1];
  if (!latestEntry) {
    display.hidden = true;
    display.classList.add('hidden');
    display.classList.remove('combo-active');
    return;
  }
  
  const multiplier = calculateComboMultiplier(latestEntry);
  if (multiplier > 1) {
    const formattedMultiplier = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(multiplier);
    display.hidden = false;
    display.classList.remove('hidden');
    display.innerHTML = `
      <span class="combo-icon">${icon('brilho', 18)}</span>
      <span>Reflexão completa · ${formattedMultiplier}×</span>
    `;
    display.classList.add('combo-active');
  } else {
    display.hidden = true;
    display.classList.add('hidden');
    display.classList.remove('combo-active');
  }
}

// ---------------------------------------------------------------------------
// Sistema de Conquistas Extendidas
// ---------------------------------------------------------------------------

function checkExtendedAchievements() {
  const newAchievements = [];
  
  for (const ach of ACHIEVEMENTS) {
    if (state.achievements.some(a => a.id === ach.id)) continue;
    
    let earned = false;
    
    switch (ach.id) {
      case 'early_bird':
        const earlyEntries = state.entries.filter(e => {
          const hour = parseInt(e.time.split(':')[0]);
          return hour < 7;
        });
        earned = earlyEntries.length >= 10;
        break;
        
      case 'night_owl':
        const lateEntries = state.entries.filter(e => {
          const hour = parseInt(e.time.split(':')[0]);
          return hour >= 22;
        });
        earned = lateEntries.length >= 10;
        break;
        
      case 'emotion_master':
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const weekEntries = state.entries.filter(e => new Date(e.date) >= oneWeekAgo);
        earned = weekEntries.filter(entry =>
          typeof entry.note === 'string' && entry.note.trim().length >= 12).length >= 5;
        break;
        
      case 'activity_variety':
        const activitiesUsed = new Set();
        for (const entry of state.entries) {
          entry.activities.forEach(act => activitiesUsed.add(act));
        }
        earned = activitiesUsed.size >= 10;
        break;
        
      case 'note_writer':
        const entriesWithNotes = state.entries.filter(e => e.note && e.note.length > 5);
        earned = entriesWithNotes.length >= 50;
        break;
        
      case 'perfect_month':
        // Conta dias distintos: várias entradas no mesmo dia continuam sendo um dia.
        const monthEntries = {};
        for (const entry of state.entries) {
          const monthKey = entry.date.substring(0, 7); // YYYY-MM
          if (!monthEntries[monthKey]) monthEntries[monthKey] = new Set();
          monthEntries[monthKey].add(entry.date);
        }
        for (const days of Object.values(monthEntries)) {
          if (days.size >= 20) {
            earned = true;
            break;
          }
        }
        break;
        
      case 'year_survivor':
        earned = distinctEntryDaysInLast(365) >= 180;
        break;
        
      default:
        // Use existing achievement checks
        const existingCheck = checkAndAwardAchievements;
        if (existingCheck) {
          // This will be handled by the existing function
          continue;
        }
    }
    
    if (earned) {
      newAchievements.push({ 
        id: ach.id, 
        earnedAt: new Date().toISOString(),
        icon: ach.icon,
        rarity: ach.rarity,
        xpReward: ach.xpReward
      });
      
      // Award XP if defined
      if (ach.xpReward) {
        state.totalXp += ach.xpReward;
        save.totalXp();
      }
    }
  }
  
  if (newAchievements.length) {
    state.achievements.push(...newAchievements);
    save.achievements();
    
    for (const ach of newAchievements) {
      const achDef = ACHIEVEMENTS.find(a => a.id === ach.id);
      const rarity = achDef.rarity || 'common';
      const rarityStyle = RARITY_STYLES[rarity];
      toast(`Novo marco: ${achDef.name} (${rarityStyle.label})`);
      showAchievementUnlockAnimation(achDef);
    }
  }
}

function checkAndAwardAchievements() {
  checkCoreAchievements();
  checkExtendedAchievements();
}

// ---------------------------------------------------------------------------
// Sistema de Recompensas por Nível
// ---------------------------------------------------------------------------

function checkLevelRewards() {
  const currentLevel = nivelDoXp(state.totalXp);
  
  for (const [level, reward] of Object.entries(LEVEL_REWARDS)) {
    if (parseInt(level) <= currentLevel && !state.unlockedRewards.includes(reward.perk)) {
      state.unlockedRewards.push(reward.perk);
      reward.unlocked = true;
      save.unlockedRewards();
      
      toast(`Nível ${level} alcançado: ${reward.name}`);
    }
  }
}

function renderLevelRewards() {
  const container = $('#levelRewardsList');
  if (!container) return;
  
  const currentLevel = nivelDoXp(state.totalXp);
  
  container.innerHTML = Object.entries(LEVEL_REWARDS)
    .sort(([a], [b]) => parseInt(a) - parseInt(b))
    .map(([level, reward]) => {
      const unlocked = parseInt(level) <= currentLevel;
      return `
        <div class="level-reward-item ${unlocked ? 'unlocked' : 'locked'}">
          <div class="level-badge">${level}</div>
          <div class="reward-info">
            <div class="reward-name">${reward.name}</div>
            <div class="reward-desc">${reward.description}</div>
          </div>
          ${unlocked ? '<div class="reward-status">✓</div>' : ''}
        </div>
      `;
    }).join('');
}

// ---------------------------------------------------------------------------
// Sistema de Títulos
// ---------------------------------------------------------------------------

function getCurrentTitle() {
  const currentLevel = nivelDoXp(state.totalXp);
  
  // Find the highest level title that's been achieved
  let title = LEVEL_TITLES[1];
  for (const [level, titleName] of Object.entries(LEVEL_TITLES)) {
    if (parseInt(level) <= currentLevel) {
      title = titleName;
    }
  }
  
  return title;
}

function renderTitleDisplay() {
  const container = $('#titleDisplay');
  if (!container) return;
  
  const title = getCurrentTitle();
  const level = nivelDoXp(state.totalXp);
  
  container.innerHTML = `
    <div class="title-container">
      <div class="title-icon">${badgeIcon('title', 42)}</div>
      <div class="title-name">${title}</div>
      <div class="title-level">Nível ${level}</div>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Feedback Visual
// ---------------------------------------------------------------------------

function showXpGainAnimation(xpAmount) {
  const reducedMotion = prefersReducedMotion();
  const popup = document.createElement('div');
  popup.className = `xp-gain-popup${reducedMotion ? ' reduced-motion' : ''}`;
  popup.setAttribute('aria-hidden', 'true');
  const particles = reducedMotion ? '' : Array.from({ length: 6 }, (_, index) =>
    `<span class="xp-particle particle-${index + 1}" aria-hidden="true"></span>`).join('');
  popup.innerHTML = `<span class="xp-gain-value">+${xpAmount} XP</span>${particles}`;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 800);
}

function showAchievementUnlockAnimation(achievement) {
  const reducedMotion = prefersReducedMotion();
  const overlay = document.createElement('div');
  overlay.className = `achievement-unlock-overlay${reducedMotion ? ' reduced-motion' : ''}`;
  overlay.setAttribute('aria-hidden', 'true');
  const particles = reducedMotion ? '' : Array.from({ length: 12 }, (_, index) =>
    `<span class="achievement-particle particle-${index + 1}" aria-hidden="true"></span>`).join('');
  overlay.innerHTML = `
    <div class="achievement-particles" aria-hidden="true">${particles}</div>
    <div class="achievement-unlock-content">
      <div class="achievement-icon">${badgeIcon(achievement.id, 72)}</div>
      <div class="achievement-name">${escapeHtml(achievement.name)}</div>
      <div class="achievement-rarity">${RARITY_STYLES[achievement.rarity || 'common'].label}</div>
    </div>
  `;
  document.body.appendChild(overlay);
  setTimeout(() => overlay.remove(), 1800);
}

// ---------------------------------------------------------------------------
// Records Pessoais
// ---------------------------------------------------------------------------

function updatePersonalRecords() {
  const currentStreak = calcStreak();
  if (currentStreak > state.personalRecords.bestStreak) {
    state.personalRecords.bestStreak = currentStreak;
  }
  
  // Check for best month
  const monthEntries = {};
  for (const entry of state.entries) {
    const monthKey = entry.date.substring(0, 7);
    monthEntries[monthKey] = (monthEntries[monthKey] || 0) + 1;
  }
  
  for (const [monthKey, count] of Object.entries(monthEntries)) {
    if (count > state.personalRecords.bestMonthEntries) {
      state.personalRecords.bestMonth = monthKey;
      state.personalRecords.bestMonthEntries = count;
    }
  }
  
  // Métricas reflexivas neutras. Os campos legados de positividade continuam
  // preservados no backup, mas deixam de orientar recompensas e interface.
  state.personalRecords.entriesWithNotes = state.entries
    .filter(entry => typeof entry.note === 'string' && entry.note.trim().length > 0).length;
  state.personalRecords.entriesWithContext = state.entries
    .filter(entry => Array.isArray(entry.activities) && entry.activities.length > 0).length;

  const entriesPerDay = state.entries.reduce((counts, entry) => {
    counts[entry.date] = (counts[entry.date] || 0) + 1;
    return counts;
  }, {});
  state.personalRecords.mostEntriesInDay = Math.max(0, ...Object.values(entriesPerDay));
  
  save.personalRecords();
}

function renderAll() {
  renderTab(state.tab);
  if (isOverlayOpen('pixels')) renderPixels();
  if (isOverlayOpen('actManager')) renderActManager();
  if (isOverlayOpen('moodManager')) renderMoodManager();
}

function goToDay(iso) {
  switchTab('entries');
  const group = document.getElementById(`day-${iso}`);
  if (!group) return;
  const reducedMotion = prefersReducedMotion();
  group.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  if (!reducedMotion) {
    group.classList.add('flash');
    setTimeout(() => group.classList.remove('flash'), 1500);
  }
}

// ---------------------------------------------------------------------------
// Entradas
// ---------------------------------------------------------------------------

function sortedEntries() {
  return [...state.entries].sort((a, b) =>
    (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')));
}

function formatJourneyRange(start, end) {
  const monthName = date => new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(date);
  if (start.getFullYear() !== end.getFullYear()) {
    return `${start.getDate()} de ${monthName(start)} de ${start.getFullYear()} a ` +
      `${end.getDate()} de ${monthName(end)} de ${end.getFullYear()}`;
  }
  if (start.getMonth() !== end.getMonth()) {
    return `${start.getDate()} de ${monthName(start)} a ${end.getDate()} de ${monthName(end)}`;
  }
  return `${start.getDate()} a ${end.getDate()} de ${monthName(end)}`;
}

function routeNodeGlyph(status) {
  const glyphs = {
    completed: '<circle cx="12" cy="12" r="8"/><path d="M8.2 12.2l2.4 2.5 5.3-5.4"/>',
    today: '<circle cx="12" cy="12" r="7"/><path d="M12 7.5v9M7.5 12h9"/>',
    pause: '<path d="M7 15.5c4.8.4 8.1-2.7 9.5-8-5.3.2-8.6 3-9.5 8z"/><path d="M7.5 16.5c2.2-2.3 4.4-4.1 7.2-5.6"/>',
    future: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
  };
  return `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" ` +
    `stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[status]}</svg>`;
}

function renderHomeOverview() {
  const overviewTargets = [
    '#homeGreeting', '#homePrompt', '#homeRhythm', '#homeMissionCount', '#homeEntryCount',
    '#journeyRoute', '#journeySummary', '#journeyChapter', '#journeyProgress',
  ];
  if (!overviewTargets.some(selector => $(selector))) return;

  checkDailyMissionsReset();
  const now = new Date();
  const today = fromISO(todayISO());
  const mondayOffset = today.getDay() === 0 ? -6 : 1 - today.getDay();
  const monday = addDays(today, mondayOffset);
  const sunday = addDays(monday, 6);
  const todayKey = toISO(today);
  const entryDates = new Set(state.entries.map(entry => entry.date));
  const weekdayLabels = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
  let completedDays = 0;

  const routeItems = weekdayLabels.map((weekday, index) => {
    const date = addDays(monday, index);
    const iso = toISO(date);
    const hasEntry = entryDates.has(iso);
    const isToday = iso === todayKey;
    let status = 'future';
    if (hasEntry) status = 'completed';
    else if (isToday) status = 'today';
    else if (iso < todayKey) status = 'pause';
    if (hasEntry) completedDays++;

    const fullDate = new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long', day: 'numeric', month: 'long',
    }).format(date);
    const stateLabel = hasEntry
      ? `registro presente${isToday ? ' hoje' : ''}`
      : isToday
        ? 'hoje, aberto para registrar quando quiser'
        : status === 'pause'
          ? 'pausa na rota, sem necessidade de recuperar'
          : 'próximo capítulo da rota';
    const classes = ['route-day', status];
    if (isToday && status !== 'today') classes.push('today');
    return `<li class="${classes.join(' ')}" data-date="${iso}" ` +
      `aria-label="${escapeHtml(fullDate)}: ${stateLabel}"${isToday ? ' aria-current="date"' : ''}>` +
      `<span class="route-node">${routeNodeGlyph(status)}</span>` +
      `<span class="route-weekday">${weekday}</span>` +
      `<span class="route-date">${String(date.getDate()).padStart(2, '0')}</span></li>`;
  }).join('');

  const route = $('#journeyRoute');
  if (route) route.innerHTML = `<ol class="week-route" aria-label="Rota das Estações desta semana">${routeItems}</ol>`;
  const summary = $('#journeySummary');
  if (summary) summary.textContent = `${completedDays} de 7 dias com registro`;
  const chapter = $('#journeyChapter');
  if (chapter) chapter.textContent = `Semana de ${formatJourneyRange(monday, sunday)}`;
  const progress = $('#journeyProgress');
  if (progress) {
    progress.style.width = `${Math.round((completedDays / 7) * 100)}%`;
    progress.setAttribute('role', 'progressbar');
    progress.setAttribute('aria-label', 'Dias registrados nesta semana');
    progress.setAttribute('aria-valuemin', '0');
    progress.setAttribute('aria-valuemax', '7');
    progress.setAttribute('aria-valuenow', String(completedDays));
  }

  const hour = now.getHours();
  const greeting = hour >= 5 && hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const greetingElement = $('#homeGreeting');
  if (greetingElement) greetingElement.textContent = greeting;
  const hasTodayEntry = entryDates.has(todayKey);
  const promptElement = $('#homePrompt');
  if (promptElement) {
    promptElement.textContent = hasTodayEntry
      ? 'Seu momento de hoje já está guardado. Volte se quiser acrescentar algo.'
      : state.entries.length
        ? 'Se fizer sentido, reserve um instante para notar como você está.'
        : 'Comece no seu ritmo: um registro breve já é suficiente.';
  }

  const rhythm = distinctEntryDaysInLast(7);
  const rhythmElement = $('#homeRhythm');
  if (rhythmElement) {
    rhythmElement.textContent = `${rhythm}/7`;
    rhythmElement.title = `${rhythm} dia${rhythm === 1 ? '' : 's'} distinto${rhythm === 1 ? '' : 's'} com registro nos últimos 7 dias`;
  }
  const activeMissionIds = new Set(DAILY_MISSIONS.map(mission => mission.id));
  const completedMissions = state.dailyMissions.completed.filter(id => activeMissionIds.has(id)).length;
  const missionElement = $('#homeMissionCount');
  if (missionElement) missionElement.textContent = `${completedMissions}/${DAILY_MISSIONS.length}`;
  const entryCountElement = $('#homeEntryCount');
  if (entryCountElement) entryCountElement.textContent = String(state.entries.length);
}

function renderEntries() {
  renderXpPanel();
  renderComboDisplay();
  renderDailyMissions();
  renderHomeOverview();
  const list = $('#entriesList');

  if (!state.entries.length) {
    const amostra = [...state.moods].sort((a, b) => a.level - b.level);
    const faces = [amostra[0], amostra[Math.floor(amostra.length / 2)], amostra[amostra.length - 1]]
      .filter(Boolean)
      .map((m, i) => moodSVG(m, i === 1 ? 40 : 34)).join('');
    list.innerHTML =
      `<div class="empty">
        <div class="faces">${faces}</div>
        <h2>Como você está?</h2>
        <p>Toque no botão + para adicionar sua primeira entrada e começar seu diário de humor.</p>
      </div>`;
    return;
  }

  const groups = new Map();
  for (const e of sortedEntries()) {
    if (!groups.has(e.date)) groups.set(e.date, []);
    groups.get(e.date).push(e);
  }

  let html = '';
  for (const [date, entries] of groups) {
    html += `<div class="day-group" id="day-${date}">`;
    html += `<h3 class="day-head">${dayLabel(date)}</h3>`;
    for (const e of entries) {
      const mood = moodDaEntrada(e);
      const acts = (e.activities || [])
        .map(actById)
        .filter(Boolean)
        .map(a => `<span class="chip">${icon(a.icon, 14)}${escapeHtml(a.name)}</span>`)
        .join('');
      html +=
        `<article class="entry" data-id="${e.id}" role="button" tabindex="0" ` +
        `aria-label="${escapeHtml(`Editar entrada de ${fullDateLabel(e.date)}${e.time ? ` às ${e.time}` : ''}, humor ${mood ? mood.name : 'removido'}`)}">
          <div class="entry-mood">${moodSVG(mood, 42)}</div>
          <div class="entry-body">
            <div class="entry-head">
              <span class="mood-name" style="--mood-color:${mood ? mood.color : GRUPOS[3].cor}">${escapeHtml(mood ? mood.name : 'humor removido')}</span>
              <span class="entry-time">${e.time || ''}</span>
            </div>
            ${acts ? `<div class="entry-acts">${acts}</div>` : ''}
            ${e.note ? `<p class="entry-note">${escapeHtml(e.note)}</p>` : ''}
          </div>
        </article>`;
    }
    html += `</div>`;
  }
  list.innerHTML = html;
}

// ---------------------------------------------------------------------------
// Calendário
// ---------------------------------------------------------------------------

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const WEEKDAYS_FULL = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

// Resumo de um dia: a média serve para a cor/valor, mas quando todas as
// entradas do dia usam o mesmo humor mostramos exatamente esse humor. Sem
// isso, um dia registrado como "radiante" apareceria com a carinha de
// "incrível" só por dividirem o mesmo grupo.
function resumoDoDia(entradas) {
  const niveis = entradas.map(nivelDaEntrada);
  const media = niveis.reduce((s, v) => s + v, 0) / niveis.length;
  const ids = new Set(entradas.map(e => {
    const m = moodDaEntrada(e);
    return m ? m.id : null;
  }));
  const unico = ids.size === 1 ? moodById([...ids][0]) : null;
  return { media, mood: unico || moodDoNivel(media) };
}

function entradasPorDia(y, m) {
  const byDay = {};
  for (const e of state.entries) {
    const d = fromISO(e.date);
    if (d.getFullYear() === y && d.getMonth() === m) {
      (byDay[d.getDate()] = byDay[d.getDate()] || []).push(e);
    }
  }
  return byDay;
}

function renderCalendar() {
  const { y, m } = state.view;
  $('#calTitle').textContent = monthLabel(y, m);

  const startDow = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = todayISO();
  const byDay = entradasPorDia(y, m);

  let html = WEEKDAYS.map((weekday, index) =>
    `<div class="cal-wd" aria-label="${WEEKDAYS_FULL[index]}">${weekday}</div>`).join('');
  for (let i = 0; i < startDow; i++) html += '<div class="cal-cell empty" aria-hidden="true"></div>';

  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const doDia = byDay[d];
    const resumo = doDia ? resumoDoDia(doDia) : null;
    const cls = ['cal-cell'];
    if (iso === today) cls.push('today');
    if (iso > today) cls.push('future');
    const isFuture = iso > today;
    const entryCount = doDia ? doDia.length : 0;
    const dateStatus = isFuture
      ? 'Data futura, ainda indisponível.'
      : resumo
        ? `${entryCount} ${entryCount === 1 ? 'registro' : 'registros'}, humor do dia ${resumo.mood ? resumo.mood.name : 'removido'}. Abrir registros.`
        : 'Sem registros. Criar registro.';
    html +=
      `<button class="${cls.join(' ')}" data-date="${iso}" ` +
      `aria-label="${escapeHtml(`${fullDateLabel(iso)}. ${dateStatus}`)}"` +
      `${iso === today ? ' aria-current="date"' : ''}${isFuture ? ' disabled' : ''}>
        ${resumo ? moodSVG(resumo.mood, 27) : '<span class="cal-dot"></span>'}
        <span class="cal-num">${d}</span>
      </button>`;
  }
  $('#calGrid').innerHTML = html;
  $('#calLegend').innerHTML = legendaHumores();
}

function legendaHumores() {
  return [...state.moods]
    .sort((a, b) => b.level - a.level || a.name.localeCompare(b.name, 'pt-BR'))
    .map(m => `<span class="leg">${moodSVG(m, 20)} ${escapeHtml(m.name)}</span>`)
    .join('');
}

function onCalendarClick(iso) {
  if (iso > todayISO()) return;
  if (state.entries.some(e => e.date === iso)) goToDay(iso);
  else openEditor(null, iso);
}

// ---------------------------------------------------------------------------
// Ano em pixels
// ---------------------------------------------------------------------------

const MONTHS_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function renderPixels() {
  const y = state.pxYear;
  $('#pxTitle').textContent = y;

  const porData = {};
  for (const e of state.entries) {
    (porData[e.date] = porData[e.date] || []).push(e);
  }

  let html = '<div class="px-mo"></div>';
  html += MONTHS_SHORT.map(mo => `<div class="px-mo">${mo}</div>`).join('');

  let preenchidos = 0;
  for (let d = 1; d <= 31; d++) {
    html += `<div class="px-daynum">${[1, 5, 10, 15, 20, 25, 30].includes(d) ? d : ''}</div>`;
    for (let m = 0; m < 12; m++) {
      if (d > new Date(y, m + 1, 0).getDate()) {
        html += '<span class="px void" aria-hidden="true"></span>';
        continue;
      }
      const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const doDia = porData[iso];
      if (!doDia) {
        html += `<span class="px" title="${iso}" aria-hidden="true"></span>`;
        continue;
      }
      preenchidos++;
      const { mood } = resumoDoDia(doDia);
      const cor = mood ? mood.color : GRUPOS[3].cor;
      const entryCount = doDia.length;
      html += `<button class="px filled" data-date="${iso}" style="background:${cor}" ` +
        `title="${iso} — ${escapeHtml(mood ? mood.name : '')}" ` +
        `aria-label="${escapeHtml(`${fullDateLabel(iso)}. ${entryCount} ${entryCount === 1 ? 'registro' : 'registros'}, humor do dia ${mood ? mood.name : 'removido'}. Abrir no diário.`)}"></button>`;
    }
  }
  $('#pxGrid').innerHTML = html;

  const diasNoAno = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 366 : 365;
  $('#pxCount').textContent = `${preenchidos} de ${diasNoAno} dias registrados`;
  $('#pxLegend').innerHTML = NIVEIS
    .map(n => `<span class="leg"><span class="px" style="background:${corDoNivel(n)};width:13px;display:inline-block"></span> ${GRUPOS[n].nome}</span>`)
    .join('');
}

function openPixels() {
  state.pxYear = new Date().getFullYear();
  renderPixels();
  openOverlay('pixels');
}

function openAchievementsManager() {
  renderAchievementsAll();
  openOverlay('achievementsManager');
}

// ---------------------------------------------------------------------------
// Estatísticas
// ---------------------------------------------------------------------------

function calcStreak() {
  const days = new Set(state.entries.map(e => e.date));
  const d = new Date();
  if (!days.has(toISO(d))) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (days.has(toISO(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function getStreakForDate(dateISO) {
  const days = new Set(state.entries.map(e => e.date));
  const d = new Date(dateISO);
  let streak = 0;
  while (days.has(toISO(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function buildChart(y, m) {
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const somas = Array(daysInMonth + 1).fill(0);
  const contas = Array(daysInMonth + 1).fill(0);
  for (const e of state.entries) {
    const d = fromISO(e.date);
    if (d.getFullYear() === y && d.getMonth() === m) {
      somas[d.getDate()] += nivelDaEntrada(e);
      contas[d.getDate()]++;
    }
  }

  if (!contas.some(c => c > 0)) return '<p class="placeholder">Sem registros neste mês.</p>';

  const W = 640, H = 220, L = 38, R = 14, T = 16, B = 30;
  const iw = W - L - R, ih = H - T - B;
  const X = d => L + (daysInMonth === 1 ? iw / 2 : (d - 1) / (daysInMonth - 1) * iw);
  const Y = v => T + (5 - v) / 4 * ih;

  let grid = '';
  for (const v of [1, 2, 3, 4, 5]) {
    grid += `<line x1="${L}" y1="${Y(v)}" x2="${W - R}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/>`;
    grid += `<circle cx="${L - 17}" cy="${Y(v)}" r="5.5" fill="${corDoNivel(v)}"/>`;
  }

  let lines = '', pts = '', seg = [];
  const flush = () => {
    if (seg.length > 1) {
      lines += `<polyline points="${seg.join(' ')}" fill="none" stroke="#7d74d9" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    seg = [];
  };
  for (let d = 1; d <= daysInMonth; d++) {
    if (!contas[d]) { flush(); continue; }
    const avg = somas[d] / contas[d];
    seg.push(`${X(d).toFixed(1)},${Y(avg).toFixed(1)}`);
    pts += `<circle cx="${X(d).toFixed(1)}" cy="${Y(avg).toFixed(1)}" r="4.5" fill="${corDoNivel(avg)}" stroke="var(--bg)" stroke-width="2"/>`;
  }
  flush();

  let labels = '';
  for (const d of new Set([1, 5, 10, 15, 20, 25, daysInMonth])) {
    if (d > daysInMonth) continue;
    labels += `<text x="${X(d).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--muted)">${d}</text>`;
  }

  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Gráfico de humor do mês">${grid}${lines}${pts}${labels}</svg>`;
}

function renderStats() {
  const { y, m } = state.view;
  $('#statsTitle').textContent = monthLabel(y, m);

  const doMes = state.entries.filter(e => {
    const d = fromISO(e.date);
    return d.getFullYear() === y && d.getMonth() === m;
  });

  const total = doMes.length;
  const avg = total ? doMes.reduce((s, e) => s + nivelDaEntrada(e), 0) / total : null;

  // Contagem por humor (não por grupo), para refletir humores personalizados.
  // Object.create(null) evita colisão com chaves herdadas do prototype: um
  // humor ou atividade chamado "constructor" zeraria a conta com um objeto {}.
  const contagem = Object.create(null);
  doMes.forEach(e => {
    const mood = moodDaEntrada(e);
    if (mood) contagem[mood.id] = (contagem[mood.id] || 0) + 1;
  });
  const maxContagem = Math.max(1, ...Object.values(contagem));
  const ordenados = [...state.moods]
    .filter(mood => contagem[mood.id])
    .sort((a, b) => contagem[b.id] - contagem[a.id] || b.level - a.level);

  const actCounts = Object.create(null);
  doMes.forEach(e => (e.activities || []).forEach(a => {
    if (actById(a)) actCounts[a] = (actCounts[a] || 0) + 1;
  }));
  const topActs = Object.entries(actCounts).sort((a, b) => b[1] - a[1]).slice(0, 10);

  const barras = ordenados.map(mood =>
    `<div class="mood-count-row">
      ${moodSVG(mood, 26)}
      <div class="bar-track"><div class="bar" style="width:${(contagem[mood.id] / maxContagem * 100).toFixed(0)}%;background:${mood.color}"></div></div>
      <span class="bar-n">${contagem[mood.id]}</span>
    </div>`).join('');

  $('#statsBody').innerHTML =
    `<div class="tiles">
      <div class="tile"><b>${calcStreak()}</b><span>dias seguidos</span></div>
      <div class="tile"><b>${total}</b><span>entradas no mês</span></div>
      <div class="tile"><b>${avg != null ? avg.toFixed(1).replace('.', ',') : '–'}</b><span>humor médio</span></div>
    </div>
    <div class="card">
      <h3>Gráfico de humor</h3>
      ${buildChart(y, m)}
    </div>
    <div class="card">
      <h3>Contagem de humores</h3>
      ${barras || '<p class="placeholder">Sem registros neste mês.</p>'}
    </div>
    <div class="card">
      <h3>Atividades</h3>
      ${topActs.length
        ? `<div class="act-chips">${topActs.map(([id, n]) => {
            const a = actById(id);
            return `<span class="chip">${icon(a.icon, 15)}${escapeHtml(a.name)} <b>${n}</b></span>`;
          }).join('')}</div>`
        : '<p class="placeholder">Nenhuma atividade registrada neste mês.</p>'}
    </div>`;
}

// ---------------------------------------------------------------------------
// Metas semanais
// ---------------------------------------------------------------------------

function mondayOf(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dow = (d.getDay() + 6) % 7; // 0 = segunda
  return addDays(d, -dow);
}

function weekProgress(actId, monday) {
  const start = toISO(monday);
  const end = toISO(addDays(monday, 6));
  const dias = new Set();
  for (const e of state.entries) {
    if (e.date >= start && e.date <= end && (e.activities || []).includes(actId)) {
      dias.add(e.date);
    }
  }
  return dias.size;
}

function goalStreak(goal) {
  let monday = mondayOf(new Date());
  if (weekProgress(goal.actId, monday) < goal.times) monday = addDays(monday, -7);
  let streak = 0;
  while (weekProgress(goal.actId, monday) >= goal.times) {
    streak++;
    monday = addDays(monday, -7);
    if (streak > 520) break;
  }
  return streak;
}

function renderGoals() {
  const box = $('#goalsList');
  if (!state.goals.length) {
    box.innerHTML = '<p class="placeholder">Nenhuma meta ainda. Crie uma para acompanhar seus hábitos.</p>';
    return;
  }
  const monday = mondayOf(new Date());
  box.innerHTML = state.goals.map(g => {
    const a = actById(g.actId);
    const done = weekProgress(g.actId, monday);
    const pct = Math.min(100, done / g.times * 100);
    const met = done >= g.times;
    const streak = goalStreak(g);
    const activityName = a ? a.name : 'atividade removida';
    return `<div class="goal-row" data-id="${g.id}" role="button" tabindex="0" ` +
      `aria-label="${escapeHtml(`Editar meta de ${activityName}: ${done} de ${g.times} dias nesta semana`)}">
      <div class="goal-top">
        <span class="goal-ico">${icon(a ? a.icon : FALLBACK_ICON, 19)}</span>
        <span class="goal-name">${escapeHtml(activityName)}</span>
        <span class="goal-frac${met ? ' met' : ''}">${done}/${g.times} esta semana</span>
      </div>
      <div class="bar-track"><div class="bar" style="width:${pct.toFixed(0)}%;background:${met ? 'var(--accent)' : '#5f5896'}"></div></div>
      <p class="goal-streak">${streak ? `${streak} semana${streak > 1 ? 's' : ''} seguida${streak > 1 ? 's' : ''} batendo a meta` : 'Sem sequência ainda'}</p>
    </div>`;
  }).join('');
}

function openGoalForm(goal = null) {
  if (!state.activities.length) {
    toast('Crie uma atividade antes de definir uma meta.');
    return;
  }
  state.goalDraft = goal ? { ...goal } : { id: null, actId: state.activities[0].id, times: 3 };

  $('#gfTitle').textContent = goal ? 'Editar meta' : 'Nova meta';
  $('#gfDelete').classList.toggle('hidden', !goal);
  $('#gfAct').innerHTML = state.activities
    .map(a => `<option value="${a.id}"${a.id === state.goalDraft.actId ? ' selected' : ''}>${escapeHtml(a.name)}</option>`)
    .join('');
  $('#gfTimes').textContent = state.goalDraft.times;
  openOverlay('goalForm');
}

function saveGoal() {
  const d = state.goalDraft;
  if (!d) return;
  d.actId = $('#gfAct').value;
  if (d.id) {
    const i = state.goals.findIndex(g => g.id === d.id);
    if (i >= 0) state.goals[i] = { ...d };
  } else {
    if (state.goals.some(g => g.actId === d.actId)) {
      toast('Já existe uma meta para essa atividade.');
      return;
    }
    state.goals.push({ ...d, id: newId() });
  }
  save.goals();
  closeOverlay('goalForm');
  renderGoals();
  toast('Meta salva.');
}

async function deleteGoal() {
  const d = state.goalDraft;
  if (!d || !d.id) return;
  if (!(await confirmDialog('Apagar esta meta?'))) return;
  state.goals = state.goals.filter(g => g.id !== d.id);
  save.goals();
  closeOverlay('goalForm');
  renderGoals();
  toast('Meta apagada.');
}

// ---------------------------------------------------------------------------
// Lembrete diário
// ---------------------------------------------------------------------------

function syncReminderUI() {
  $('#remToggle').checked = state.reminder.enabled;
  $('#remTime').value = state.reminder.time;
}

async function toggleReminder(on) {
  state.reminder.enabled = on;
  if (on && 'Notification' in window && Notification.permission === 'default') {
    try {
      await Notification.requestPermission();
    } catch { /* navegador sem suporte */ }
  }
  save.reminder();
  if (on) {
    const bloqueado = !('Notification' in window) || Notification.permission !== 'granted';
    toast(bloqueado
      ? `Lembrete ativado às ${state.reminder.time} (aviso dentro do app).`
      : `Lembrete ativado às ${state.reminder.time}.`);
  } else {
    toast('Lembrete desativado.');
  }
}

function fireReminder() {
  const msg = 'Como você está hoje? Registre seu dia no diares.';
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification('diares', { body: msg, icon: 'icons/icon-192.png', tag: 'diares-lembrete' });
      return;
    } catch { /* cai para o aviso interno */ }
  }
  toast(msg);
}

function checkReminder() {
  const r = state.reminder;
  if (!r.enabled) return;
  const hoje = todayISO();
  if (r.lastFired === hoje) return;
  if (new Date().toTimeString().slice(0, 5) < r.time) return;
  if (state.entries.some(e => e.date === hoje)) return;
  r.lastFired = hoje;
  save.reminder();
  fireReminder();
}

// ---------------------------------------------------------------------------
// PWA: service worker, instalação e diagnóstico
// ---------------------------------------------------------------------------

function registrarSW() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sem offline */ });
  });
}

// Confere se o app shell está mesmo no cache, em vez de deduzir isso da mera
// presença do service worker: se algum arquivo falhou no pré-cache, o app não
// abriria offline e a mensagem estaria mentindo.
async function shellEstaCacheado() {
  if (!('caches' in window)) return false;
  try {
    const nomes = await caches.keys();
    for (const nome of nomes) {
      const c = await caches.open(nome);
      const essenciais = await Promise.all(
        ['./index.html', './style.css', './app.js'].map(p => c.match(p)));
      if (essenciais.every(Boolean)) return true;
    }
  } catch { /* sem acesso ao cache */ }
  return false;
}

function renderStatusApp() {
  const el = $('#statusApp');
  if (!el) return;
  const standalone = window.matchMedia('(display-mode: standalone)').matches
    || window.navigator.standalone === true;
  const partes = [];

  if (standalone) partes.push('Rodando como aplicativo instalado.');
  if (!window.isSecureContext) {
    partes.push('Este endereço é HTTP simples, então o modo offline e a instalação ficam ' +
      'indisponíveis. Abra por http://localhost ou por HTTPS para instalar.');
  }
  el.textContent = partes.join(' ');
  el.hidden = !partes.length;

  if (window.isSecureContext && navigator.serviceWorker && navigator.serviceWorker.controller) {
    shellEstaCacheado().then(ok => {
      const texto = ok ? 'Disponível offline.' : 'Preparando o modo offline...';
      el.textContent = [...partes, texto].join(' ');
      el.hidden = false;
    });
  }
}

function configurarInstalacao() {
  const card = $('#cardInstalar');
  const botao = $('#btnInstalar');

  window.addEventListener('beforeinstallprompt', ev => {
    ev.preventDefault();
    state.promptInstalar = ev;
    card.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    state.promptInstalar = null;
    card.hidden = true;
    toast('diares instalado na tela inicial.');
    renderStatusApp();
  });

  botao.addEventListener('click', async () => {
    const p = state.promptInstalar;
    if (!p) {
      toast('Use o menu do navegador e escolha "Instalar app" ou "Adicionar à tela inicial".');
      return;
    }
    p.prompt();
    const { outcome } = await p.userChoice;
    state.promptInstalar = null;
    if (outcome === 'accepted') card.hidden = true;
    else toast('Instalação cancelada.');
  });
}

// ---------------------------------------------------------------------------
// Mais / dados
// ---------------------------------------------------------------------------

function renderMore() {
  $('#totalCount').textContent = state.entries.length;
  $('#totalXp').textContent = state.totalXp;
  renderGoals();
  syncReminderUI();
  renderStatusApp();
  
  // Render new gamification elements
  renderDailyMissions();
  renderComboDisplay();
  renderTitleDisplay();
  renderLevelRewards();
  renderPersonalRecords();
  renderRecentAchievements();
}

function renderRecentAchievements() {
  const container = $('#recentAchievements');
  if (!container) return;
  
  if (!state.achievements.length) {
    container.innerHTML = '<p class="placeholder" style="grid-column: 1/-1; text-align: center;">A rota está pronta para o primeiro marco.</p>';
    return;
  }
  
  // Show last 6 achievements
  const recent = state.achievements.slice(-6).reverse();
  container.innerHTML = recent.map(ach => {
    const achDef = ACHIEVEMENTS.find(a => a.id === ach.id);
    if (!achDef) return '';
    const rarity = achDef.rarity || 'common';
    return `
      <div class="achievement-badge unlocked rarity-${rarity}">
        <div class="badge-icon">${badgeIcon(achDef.id, 48)}</div>
        <div class="badge-name">${achDef.name}</div>
        <div class="badge-rarity ${rarity}">${RARITY_STYLES[rarity].label}</div>
      </div>
    `;
  }).join('');
}

function renderPersonalRecords() {
  const container = $('#personalRecordsList');
  if (!container) return;
  
  const records = state.personalRecords;
  const entriesWithNotes = state.entries
    .filter(entry => typeof entry.note === 'string' && entry.note.trim().length > 0).length;
  const entriesWithContext = state.entries
    .filter(entry => Array.isArray(entry.activities) && entry.activities.length > 0).length;
  let bestMonth = 'Ainda sem registros';
  if (/^\d{4}-\d{2}$/.test(records.bestMonth || '')) {
    const [year, month] = records.bestMonth.split('-').map(Number);
    bestMonth = monthLabel(year, month - 1);
  }
  container.innerHTML = `
    <div class="record-item">
      <span class="record-label">Maior sequência registrada</span>
      <span class="record-value">${records.bestStreak} dias</span>
    </div>
    <div class="record-item">
      <span class="record-label">Mês com mais registros</span>
      <span class="record-value">${bestMonth}</span>
    </div>
    <div class="record-item">
      <span class="record-label">Entradas com contexto</span>
      <span class="record-value">${entriesWithContext}</span>
    </div>
    <div class="record-item">
      <span class="record-label">Entradas com notas</span>
      <span class="record-value">${entriesWithNotes}</span>
    </div>
  `;
}

function renderAchievementsAll() {
  const list = $('#achievementsAllList');
  if (!list) return;
  const earned = new Set(state.achievements.map(a => a.id));
  list.innerHTML = ACHIEVEMENTS.map(ach => {
    const got = earned.has(ach.id);
    const achRec = got ? state.achievements.find(a => a.id === ach.id) : null;
    const date = got
      ? `Desbloqueado em ${new Date(achRec.earnedAt).toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })}`
      : 'A descobrir';
    const rarity = ach.rarity || 'common';
    const rarityStyle = RARITY_STYLES[rarity];
    return `<div class="achievement-row${got ? '' : ' locked'}">
      <div class="achievement-icon">${badgeIcon(ach.id, 44)}</div>
      <div class="achievement-info">
        <h3>${ach.name}</h3>
        <p>${ach.description}</p>
        <small style="color: ${got ? rarityStyle.color : 'var(--muted)'}">${got ? rarityStyle.label + ' • ' : ''}${date}</small>
      </div>
    </div>`;
  }).join('');
}

function exportBackup() {
  const payload = {
    app: 'diares',
    version: 3,
    exportedAt: new Date().toISOString(),
    entries: state.entries,
    moods: state.moods,
    activities: state.activities,
    goals: state.goals,
    reminder: state.reminder,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `diares-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Backup exportado.');
}

function importBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const entries = Array.isArray(data) ? data : data && data.entries;
      if (!Array.isArray(entries)) throw new Error('formato');
      const objeto = !Array.isArray(data);

      if (objeto && Array.isArray(data.moods)) {
        const conhecidos = new Set(state.moods.map(m => m.id));
        for (const m of data.moods) {
          if (isValidMood(m) && !conhecidos.has(m.id)) {
            state.moods.push(normalizarMood(m));
            conhecidos.add(m.id);
          }
        }
        save.moods();
      }

      if (objeto && Array.isArray(data.activities)) {
        const conhecidas = new Set(state.activities.map(a => a.id));
        for (const a of data.activities) {
          if (isValidActivity(a) && !conhecidas.has(a.id)) {
            state.activities.push({
              id: a.id,
              name: String(a.name).trim(),
              icon: ICONS[a.icon] ? a.icon : FALLBACK_ICON,
            });
            conhecidas.add(a.id);
          }
        }
        save.activities();
      }

      const existentes = new Set(state.entries.map(e => e.id));
      let adicionadas = 0;
      for (const e of entries) {
        if (isValidEntry(e) && !existentes.has(e.id)) {
          state.entries.push(normalizarEntrada(e));
          existentes.add(e.id);
          adicionadas++;
        }
      }
      migrarEntradas();
      save.entries();

      if (objeto && Array.isArray(data.goals)) {
        const metasConhecidas = new Set(state.goals.map(g => g.actId));
        for (const g of data.goals) {
          if (isValidGoal(g) && !metasConhecidas.has(g.actId)) {
            state.goals.push({ id: newId(), actId: g.actId, times: g.times });
            metasConhecidas.add(g.actId);
          }
        }
        save.goals();
      }

      buildMoodRow();
      buildActsGrid();
      renderAll();
      toast(`${adicionadas} entrada(s) importada(s).`);
    } catch {
      toast('Arquivo inválido.');
    }
  };
  reader.readAsText(file);
}

const SAMPLE_NOTES = [
  'Dia produtivo no trabalho.',
  'Caminhada no fim da tarde, ar fresco.',
  'Maratona de série à noite.',
  'Almoço com a família no domingo.',
  'Treino pesado hoje, cansaço bom.',
  'Li alguns capítulos antes de dormir.',
  'Dia corrido, mas deu tudo certo.',
  'Joguei com os amigos online até tarde.',
];

function loadSample() {
  if (!state.activities.length || !state.moods.length) {
    toast('Crie ao menos um humor e uma atividade antes.');
    return;
  }
  const pesos = [[5, 2], [4, 4], [3, 3], [2, 1.5], [1, 0.7]];
  const pesoTotal = pesos.reduce((s, [, w]) => s + w, 0);
  const sortearNivel = () => {
    let r = Math.random() * pesoTotal;
    for (const [nivel, w] of pesos) {
      if ((r -= w) <= 0) return nivel;
    }
    return 3;
  };

  const diasExistentes = new Set(state.entries.map(e => e.date));
  let adicionadas = 0;
  for (let back = 0; back < 120; back++) {
    if (Math.random() > 0.85) continue;
    const iso = toISO(addDays(new Date(), -back));
    if (diasExistentes.has(iso)) continue;
    diasExistentes.add(iso);
    const mood = moodDoNivel(sortearNivel());
    if (!mood) continue;
    const nActs = 1 + Math.floor(Math.random() * 4);
    const acts = [...state.activities].sort(() => Math.random() - 0.5).slice(0, nActs).map(a => a.id);
    state.entries.push({
      id: newId(),
      date: iso,
      time: `${String(8 + Math.floor(Math.random() * 15)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      mood: mood.id,
      activities: acts,
      note: Math.random() < 0.35 ? SAMPLE_NOTES[Math.floor(Math.random() * SAMPLE_NOTES.length)] : '',
    });
    adicionadas++;
  }
  save.entries();
  renderAll();
  toast(`${adicionadas} entrada(s) de exemplo adicionada(s).`);
}

// ---------------------------------------------------------------------------
// Gerenciador de humores
// ---------------------------------------------------------------------------

function usoDoMood(id) {
  return state.entries.filter(e => e.mood === id).length;
}

function renderMoodManager() {
  const box = $('#mmList');
  let html = '';
  for (const nivel of NIVEIS) {
    const doNivel = state.moods.filter(m => m.level === nivel);
    if (!doNivel.length) continue;
    html += `<h4 class="mm-grupo">${GRUPOS[nivel].nome}</h4>`;
    html += doNivel.map(m => {
      const uso = usoDoMood(m.id);
      return `<div class="mm-row" data-id="${m.id}" role="button" tabindex="0" ` +
        `aria-label="${escapeHtml(`Editar humor ${m.name}, ${uso ? `${uso} ${uso === 1 ? 'entrada' : 'entradas'}` : 'sem uso'}`)}">
        ${moodSVG(m, 34)}
        <span class="mm-name">${escapeHtml(m.name)}</span>
        <span class="mm-uso">${uso ? `${uso} entrada${uso > 1 ? 's' : ''}` : 'sem uso'}</span>
        <span class="am-edit">${icon('lapis', 17)}</span>
      </div>`;
    }).join('');
  }
  box.innerHTML = html || '<p class="placeholder">Nenhum humor. Toque em + para criar.</p>';
}

function openMoodManager() {
  renderMoodManager();
  openOverlay('moodManager');
}

function renderMoodFormPreview() {
  const d = state.moodDraft;
  $('#mfPreview').innerHTML =
    `${faceSVG(d.face, d.color, 64, d.name)}<span class="mf-nome">${escapeHtml(d.name || 'sem nome')}</span>`;
  $$('#mfLevels button').forEach(button => {
    const selected = Number(button.dataset.level) === d.level;
    button.classList.toggle('sel', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  $$('#mfFaces button').forEach(button => {
    const selected = Number(button.dataset.face) === d.face;
    button.classList.toggle('sel', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  $$('#mfColors button').forEach(button => {
    const selected = button.dataset.color === d.color;
    button.classList.toggle('sel', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function openMoodForm(mood = null) {
  state.moodDraft = mood
    ? { ...mood }
    : { id: null, name: '', color: PALETA[9], level: 3, face: 3 };

  $('#mfTitle').textContent = mood ? 'Editar humor' : 'Novo humor';
  $('#mfDelete').classList.toggle('hidden', !mood);
  $('#mfName').value = state.moodDraft.name;

  $('#mfLevels').innerHTML = NIVEIS.map(n =>
    `<button data-level="${n}" aria-pressed="${n === state.moodDraft.level}"><span class="pip" ` +
    `style="background:${GRUPOS[n].cor}"></span>${GRUPOS[n].nome}</button>`).join('');
  $('#mfFaces').innerHTML = FACES.map(f =>
    `<button data-face="${f}" aria-label="Rosto ${GRUPOS[f].nome}" ` +
    `aria-pressed="${f === state.moodDraft.face}">${faceSVG(f, state.moodDraft.color, 30)}</button>`).join('');
  $('#mfColors').innerHTML = PALETA.map(c =>
    `<button data-color="${c}" style="background:${c}" aria-label="Cor ${c}" ` +
    `aria-pressed="${c === state.moodDraft.color}"></button>`).join('');

  renderMoodFormPreview();
  openOverlay('moodForm');
}

function atualizarRostosDoForm() {
  const d = state.moodDraft;
  $('#mfFaces').innerHTML = FACES.map(f =>
    `<button data-face="${f}" aria-label="Rosto ${GRUPOS[f].nome}" ` +
    `aria-pressed="${f === d.face}">${faceSVG(f, d.color, 30)}</button>`).join('');
}

function saveMood() {
  const d = state.moodDraft;
  if (!d) return;
  const nome = $('#mfName').value.trim();
  if (!nome) {
    toast('Dê um nome para o humor.');
    return;
  }
  const repetido = state.moods.some(m =>
    m.id !== d.id && m.name.toLowerCase() === nome.toLowerCase());
  if (repetido) {
    toast('Já existe um humor com esse nome.');
    return;
  }

  if (d.id) {
    const i = state.moods.findIndex(m => m.id === d.id);
    if (i >= 0) state.moods[i] = { ...state.moods[i], name: nome, color: d.color, level: d.level, face: d.face };
  } else {
    const id = idUnico(nome, new Set(state.moods.map(m => m.id)), 'humor');
    state.moods.push({ id, name: nome, color: d.color, level: d.level, face: d.face });
  }
  save.moods();
  closeOverlay('moodForm');
  buildMoodRow();
  renderMoodManager();
  renderAll();
  toast('Humor salvo.');
}

async function deleteMood() {
  const d = state.moodDraft;
  if (!d || !d.id) return;

  if (state.moods.length <= 1) {
    toast('É preciso manter ao menos um humor.');
    return;
  }

  const uso = usoDoMood(d.id);
  let substituto = null;
  if (uso) {
    substituto = state.moods.find(m => m.id !== d.id && m.level === d.level)
      || [...state.moods].filter(m => m.id !== d.id)
          .sort((a, b) => Math.abs(a.level - d.level) - Math.abs(b.level - d.level))[0];
    if (!substituto) {
      toast('Não há outro humor para receber essas entradas.');
      return;
    }
  }

  const msg = uso
    ? `Apagar "${d.name}"? As ${uso} entrada(s) que usam esse humor passarão a usar "${substituto.name}".`
    : `Apagar "${d.name}"?`;
  if (!(await confirmDialog(msg))) return;

  if (uso) {
    state.entries.forEach(e => { if (e.mood === d.id) e.mood = substituto.id; });
    save.entries();
  }
  state.moods = state.moods.filter(m => m.id !== d.id);
  if (state.selMood === d.id) state.selMood = uso ? substituto.id : null;
  save.moods();

  closeOverlay('moodForm');
  buildMoodRow();
  renderMoodManager();
  renderAll();
  toast('Humor apagado.');
}

// ---------------------------------------------------------------------------
// Gerenciador de atividades
// ---------------------------------------------------------------------------

function renderActManager() {
  $('#amList').innerHTML = state.activities.length
    ? state.activities.map(a =>
        `<div class="am-row" data-id="${a.id}" role="button" tabindex="0" ` +
        `aria-label="${escapeHtml(`Editar atividade ${a.name}`)}">
          <span class="am-ico">${icon(a.icon, 21)}</span>
          <span class="am-name">${escapeHtml(a.name)}</span>
          <span class="am-edit">${icon('lapis', 17)}</span>
        </div>`).join('')
    : '<p class="placeholder">Nenhuma atividade. Toque em + para criar.</p>';
}

function openActManager() {
  renderActManager();
  openOverlay('actManager');
}

function openActForm(act = null) {
  state.actDraft = act ? { ...act } : { id: null, name: '', icon: ICON_IDS[0] };
  $('#afTitle').textContent = act ? 'Editar atividade' : 'Nova atividade';
  $('#afDelete').classList.toggle('hidden', !act);
  $('#afName').value = state.actDraft.name;
  $('#afIcons').innerHTML = ICON_IDS.map(id =>
    `<button data-icon="${id}" class="${id === state.actDraft.icon ? 'sel' : ''}" ` +
    `aria-label="Ícone ${id}" aria-pressed="${id === state.actDraft.icon}">${icon(id, 22)}</button>`).join('');
  openOverlay('actForm');
}

function saveActivity() {
  const d = state.actDraft;
  if (!d) return;
  const nome = $('#afName').value.trim();
  if (!nome) {
    toast('Dê um nome para a atividade.');
    return;
  }
  const repetido = state.activities.some(a =>
    a.id !== d.id && a.name.toLowerCase() === nome.toLowerCase());
  if (repetido) {
    toast('Já existe uma atividade com esse nome.');
    return;
  }

  if (d.id) {
    const i = state.activities.findIndex(a => a.id === d.id);
    if (i >= 0) state.activities[i] = { ...state.activities[i], name: nome, icon: d.icon };
  } else {
    const id = idUnico(nome, new Set(state.activities.map(a => a.id)), 'atividade');
    state.activities.push({ id, name: nome, icon: d.icon });
  }
  save.activities();
  closeOverlay('actForm');
  buildActsGrid();
  renderActManager();
  renderAll();
  toast('Atividade salva.');
}

async function deleteActivity() {
  const d = state.actDraft;
  if (!d || !d.id) return;

  const uso = state.entries.filter(e => (e.activities || []).includes(d.id)).length;
  const msg = uso
    ? `Apagar "${d.name}"? Ela será removida de ${uso} entrada(s) e das metas ligadas a ela.`
    : `Apagar "${d.name}"?`;
  if (!(await confirmDialog(msg))) return;

  state.activities = state.activities.filter(a => a.id !== d.id);
  state.entries.forEach(e => {
    if (e.activities) e.activities = e.activities.filter(a => a !== d.id);
  });
  state.goals = state.goals.filter(g => g.actId !== d.id);
  state.selActs.delete(d.id);

  save.activities();
  save.entries();
  save.goals();

  closeOverlay('actForm');
  buildActsGrid();
  renderActManager();
  renderAll();
  toast('Atividade apagada.');
}

// ---------------------------------------------------------------------------
// Editor de entrada
// ---------------------------------------------------------------------------

function moodsOrdenados() {
  return [...state.moods].sort((a, b) => b.level - a.level);
}

function buildMoodRow() {
  $('#moodRow').innerHTML = state.moods.length
    ? moodsOrdenados().map(m =>
        `<button class="mood-btn" data-mood="${m.id}" aria-pressed="${state.selMood === m.id}">` +
        `${moodSVG(m, 52)}<span>${escapeHtml(m.name)}</span></button>`).join('')
    : '<p class="placeholder">Nenhum humor. Toque em "editar" para criar.</p>';
  updateEditorUI();
}

function buildActsGrid() {
  $('#actsGrid').innerHTML = state.activities.length
    ? state.activities.map(a =>
        `<button class="act" data-act="${a.id}" aria-pressed="${state.selActs.has(a.id)}">` +
        `<span class="ico">${icon(a.icon, 24)}</span><span>${escapeHtml(a.name)}</span></button>`).join('')
    : '<p class="placeholder">Nenhuma atividade. Toque em "editar" para criar.</p>';
  updateEditorUI();
}

function updateEditorUI() {
  $$('#moodRow .mood-btn').forEach(b => {
    const id = b.dataset.mood;
    const selected = state.selMood === id;
    b.classList.toggle('sel', selected);
    b.classList.toggle('dim', state.selMood !== null && state.selMood !== id);
    b.setAttribute('aria-pressed', String(selected));
  });
  $$('#actsGrid .act').forEach(b => {
    const selected = state.selActs.has(b.dataset.act);
    b.classList.toggle('sel', selected);
    b.setAttribute('aria-pressed', String(selected));
  });
  $('#edSave').disabled = !state.selMood;
  $('#edDelete').classList.toggle('hidden', !state.editingId);
}

function openEditor(entry = null, presetDate = null) {
  state.editingId = entry ? entry.id : null;
  if (entry) {
    const m = moodDaEntrada(entry);
    state.selMood = m ? m.id : null;
  } else {
    state.selMood = null;
  }
  state.selActs = new Set(entry ? entry.activities || [] : []);
  $('#edDate').value = entry ? entry.date : (presetDate || todayISO());
  $('#edTime').value = entry ? (entry.time || '12:00') : new Date().toTimeString().slice(0, 5);
  $('#edNote').value = entry ? (entry.note || '') : '';
  $('#edDate').max = todayISO();
  updateEditorUI();
  openOverlay('editor');
}

function closeEditor() {
  closeOverlay('editor');
}

function saveEntry() {
  if (!state.selMood) {
    toast('Escolha como você está antes de salvar.');
    return;
  }
  let date = $('#edDate').value || todayISO();
  if (date > todayISO()) date = todayISO();
  const dados = {
    date,
    time: $('#edTime').value || '12:00',
    mood: state.selMood,
    activities: [...state.selActs],
    note: $('#edNote').value.trim(),
  };
  
  const isNewEntry = !state.editingId;
  
  if (state.editingId) {
    const i = state.entries.findIndex(e => e.id === state.editingId);
    if (i >= 0) state.entries[i] = { ...state.entries[i], ...dados };
  } else {
    state.entries.push({ id: newId(), ...dados });
  }
  save.entries();
  
  // Calculate XP with multiplier for new entries only
  let xpEarned = 0;
  if (isNewEntry) {
    const xpResult = calculateXpWithMultiplier({ ...dados, mood: state.selMood });
    xpEarned = xpResult.final;
    const antes = nivelDoXp(state.totalXp);
    state.totalXp += xpEarned;
    save.totalXp();
    
    // Check daily missions
    checkDailyMissions({ ...dados, mood: state.selMood });
    
    // Check for new achievements
    checkAndAwardAchievements();
    
    // Check level rewards
    checkLevelRewards();
    
    // Update personal records
    updatePersonalRecords();
    
    closeEditor();
    renderAll();
    
    const depois = nivelDoXp(state.totalXp);
    const levelUp = depois > antes;
    
    // Show XP gain animation
    showXpGainAnimation(xpEarned);
    
    if (levelUp) {
      toast(`Nível ${depois} alcançado. +${xpEarned} XP`);
    } else if (xpResult.multiplier > 1) {
      const multiplierLabel = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })
        .format(xpResult.multiplier);
      toast(`Entrada salva. +${xpEarned} XP (reflexão ${multiplierLabel}×)`);
    } else {
      toast(`Entrada salva. +${xpEarned} XP`);
    }
  } else {
    // Editing existing entry - no XP or missions
    closeEditor();
    renderAll();
    toast('Entrada atualizada.');
  }
}

async function deleteEntry() {
  if (!state.editingId) return;
  if (!(await confirmDialog('Apagar esta entrada? Essa ação não pode ser desfeita.'))) return;
  state.entries = state.entries.filter(e => e.id !== state.editingId);
  save.entries();
  closeEditor();
  renderAll();
  toast('Entrada apagada.');
}

// ---------------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------------

function shiftMonth(delta) {
  const d = new Date(state.view.y, state.view.m + delta, 1);
  state.view = { y: d.getFullYear(), m: d.getMonth() };
  renderTab(state.tab);
}

function init() {
  initTheme();
  migrarEntradas();
  buildMoodRow();
  buildActsGrid();
  $('#edDate').max = todayISO();
  $$('.editor').forEach(overlay => overlay.setAttribute('aria-hidden', String(!overlay.classList.contains('open'))));
  $('#modal')?.setAttribute('aria-hidden', String($('#modal').hidden));

  document.addEventListener('keydown', handleDialogKeyboard);
  document.addEventListener('keydown', activateCustomButtonFromKeyboard);

  $$('.nav-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  $('#fab').addEventListener('click', () => openEditor());
  $('#quickCheckin')?.addEventListener('click', () => openEditor());
  $('#openCalendarShortcut')?.addEventListener('click', () => switchTab('calendar'));
  $('#themeToggle')?.addEventListener('click', toggleResolvedTheme);
  $$('.theme-choice[data-theme-choice]').forEach(choice => {
    choice.addEventListener('click', () => applyThemePreference(choice.dataset.themeChoice));
  });

  $('#entriesList').addEventListener('click', ev => {
    const card = ev.target.closest('.entry');
    if (!card) return;
    const entry = state.entries.find(e => e.id === card.dataset.id);
    if (entry) openEditor(entry);
  });

  $('#calGrid').addEventListener('click', ev => {
    const cell = ev.target.closest('.cal-cell[data-date]');
    if (cell) onCalendarClick(cell.dataset.date);
  });

  $('#calPrev').addEventListener('click', () => shiftMonth(-1));
  $('#calNext').addEventListener('click', () => shiftMonth(1));
  $('#statsPrev').addEventListener('click', () => shiftMonth(-1));
  $('#statsNext').addEventListener('click', () => shiftMonth(1));

  // Editor
  $('#moodRow').addEventListener('click', ev => {
    const b = ev.target.closest('.mood-btn');
    if (!b) return;
    state.selMood = b.dataset.mood;
    updateEditorUI();
  });

  $('#actsGrid').addEventListener('click', ev => {
    const b = ev.target.closest('.act');
    if (!b) return;
    const id = b.dataset.act;
    state.selActs.has(id) ? state.selActs.delete(id) : state.selActs.add(id);
    updateEditorUI();
  });

  $('#edClose').addEventListener('click', closeEditor);
  $('#edSave').addEventListener('click', saveEntry);
  $('#edDelete').addEventListener('click', deleteEntry);
  $('#edManageActs').addEventListener('click', openActManager);
  $('#edManageMoods').addEventListener('click', openMoodManager);

  // Humores
  $('#btnManageMoods').addEventListener('click', openMoodManager);
  $('#mmClose').addEventListener('click', () => closeOverlay('moodManager'));
  $('#mmAdd').addEventListener('click', () => openMoodForm());
  $('#mmList').addEventListener('click', ev => {
    const row = ev.target.closest('.mm-row');
    if (!row) return;
    const mood = moodById(row.dataset.id);
    if (mood) openMoodForm(mood);
  });
  $('#mfClose').addEventListener('click', () => closeOverlay('moodForm'));
  $('#mfSave').addEventListener('click', saveMood);
  $('#mfDelete').addEventListener('click', deleteMood);
  $('#mfName').addEventListener('input', ev => {
    state.moodDraft.name = ev.target.value;
    renderMoodFormPreview();
  });
  $('#mfLevels').addEventListener('click', ev => {
    const b = ev.target.closest('button[data-level]');
    if (!b) return;
    state.moodDraft.level = Number(b.dataset.level);
    renderMoodFormPreview();
  });
  $('#mfFaces').addEventListener('click', ev => {
    const b = ev.target.closest('button[data-face]');
    if (!b) return;
    state.moodDraft.face = Number(b.dataset.face);
    renderMoodFormPreview();
  });
  $('#mfColors').addEventListener('click', ev => {
    const b = ev.target.closest('button[data-color]');
    if (!b) return;
    state.moodDraft.color = b.dataset.color;
    atualizarRostosDoForm();
    renderMoodFormPreview();
  });

  // Atividades
  $('#amClose').addEventListener('click', () => closeOverlay('actManager'));
  $('#amAdd').addEventListener('click', () => openActForm());
  $('#amList').addEventListener('click', ev => {
    const row = ev.target.closest('.am-row');
    if (!row) return;
    const act = actById(row.dataset.id);
    if (act) openActForm(act);
  });
  $('#afClose').addEventListener('click', () => closeOverlay('actForm'));
  $('#afSave').addEventListener('click', saveActivity);
  $('#afDelete').addEventListener('click', deleteActivity);
  $('#afIcons').addEventListener('click', ev => {
    const b = ev.target.closest('button[data-icon]');
    if (!b) return;
    state.actDraft.icon = b.dataset.icon;
    $$('#afIcons button').forEach(button => {
      const selected = button === b;
      button.classList.toggle('sel', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  });

  // Ano em pixels
  $('#btnPixels').addEventListener('click', openPixels);
  $('#pxClose').addEventListener('click', () => closeOverlay('pixels'));
  $('#pxPrev').addEventListener('click', () => { state.pxYear--; renderPixels(); });
  $('#pxNext').addEventListener('click', () => { state.pxYear++; renderPixels(); });
  $('#pxGrid').addEventListener('click', ev => {
    const cell = ev.target.closest('.px.filled');
    if (!cell) return;
    closeOverlay('pixels');
    goToDay(cell.dataset.date);
  });

  // Metas
  $('#btnNewGoal').addEventListener('click', () => openGoalForm());
  $('#goalsList').addEventListener('click', ev => {
    const row = ev.target.closest('.goal-row');
    if (!row) return;
    const goal = state.goals.find(g => g.id === row.dataset.id);
    if (goal) openGoalForm(goal);
  });
  $('#gfClose').addEventListener('click', () => closeOverlay('goalForm'));
  $('#gfSave').addEventListener('click', saveGoal);
  $('#gfDelete').addEventListener('click', deleteGoal);
  $('#gfMinus').addEventListener('click', () => {
    state.goalDraft.times = Math.max(1, state.goalDraft.times - 1);
    $('#gfTimes').textContent = state.goalDraft.times;
  });
  $('#gfPlus').addEventListener('click', () => {
    state.goalDraft.times = Math.min(7, state.goalDraft.times + 1);
    $('#gfTimes').textContent = state.goalDraft.times;
  });

  // Lembrete
  $('#remToggle').addEventListener('change', ev => toggleReminder(ev.target.checked));
  $('#remTime').addEventListener('change', ev => {
    state.reminder.time = ev.target.value || '21:00';
    state.reminder.lastFired = '';
    save.reminder();
    if (state.reminder.enabled) toast(`Lembrete às ${state.reminder.time}.`);
  });

  // Dados
  $('#btnManageActs').addEventListener('click', openActManager);
  $('#btnExport').addEventListener('click', exportBackup);
  $('#btnImport').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', ev => {
    if (ev.target.files[0]) importBackup(ev.target.files[0]);
    ev.target.value = '';
  });
  $('#btnSample').addEventListener('click', loadSample);
  $('#btnWipe').addEventListener('click', async () => {
    if (!(await confirmDialog('Apagar todos os dados? Entradas, humores e atividades personalizados e metas serão perdidos.'))) return;
    state.entries = [];
    state.goals = [];
    state.moods = DEFAULT_MOODS.map(m => ({ ...m }));
    state.activities = DEFAULT_ACTIVITIES.map(a => ({ ...a }));
    state.selMood = null;
    save.entries();
    save.goals();
    save.moods();
    save.activities();
    buildMoodRow();
    buildActsGrid();
    renderAll();
    toast('Todos os dados foram apagados.');
  });
  $('#btnViewAchievements').addEventListener('click', openAchievementsManager);
  $('#achClose').addEventListener('click', () => closeOverlay('achievementsManager'));

  // Atalho do manifest: abrir direto o editor
  if (new URLSearchParams(location.search).get('acao') === 'nova') openEditor();

  configurarInstalacao();
  registrarSW();
  switchTab(state.tab);

  if (entradasDescartadas > 0) {
    toast(`${entradasDescartadas} entrada(s) corrompida(s) foram ignoradas.`);
  }

  checkReminder();
  setInterval(checkReminder, 30000);
}

init();
