# Proposta de Melhoria de Gamificação - diares

## Visão Geral
Transformar o sistema de gamificação existente em uma experiência mais envolvente e motivadora, mantendo a simplicidade do app.

## Prioridades de Implementação

### 1. Sistema de Missões Diárias (Alta Prioridade)
**Por que:** Mantém engajamento diário e oferece objetivos claros

**Implementação:**
- 3 missões diárias que resetam às 00:00
- Recompensa de XP extra por completar missões
- Visual de checklist com progresso
- Notificação de missões completas

**Código sugerido:**
```javascript
const DAILY_MISSIONS = [
  {
    id: 'register_today',
    name: 'Diário do Dia',
    description: 'Registre pelo menos uma entrada hoje',
    xpReward: 25,
    check: () => {
      const today = todayISO();
      return state.entries.some(e => e.date === today);
    }
  },
  {
    id: 'mood_variety',
    name: 'Explorador de Emoções',
    description: 'Use um humor diferente de ontem',
    xpReward: 15,
    check: (entry) => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayISO = yesterday.toISOString().split('T')[0];
      
      const yesterdayEntry = state.entries.find(e => e.date === yesterdayISO);
      if (!yesterdayEntry) return true;
      
      return entry.mood !== yesterdayEntry.mood;
    }
  },
  {
    id: 'activity_combo',
    name: 'Ativo',
    description: 'Registre pelo menos 2 atividades',
    xpReward: 20,
    check: (entry) => entry.activities && entry.activities.length >= 2
  }
];

function checkDailyMissions(entry) {
  const today = todayISO();
  const missionKey = `diares.dailyMissions.${today}`;
  let dailyProgress = readJSON(missionKey, { completed: [], totalXp: 0 });
  
  for (const mission of DAILY_MISSIONS) {
    if (dailyProgress.completed.includes(mission.id)) continue;
    
    if (mission.check(entry)) {
      dailyProgress.completed.push(mission.id);
      dailyProgress.totalXp += mission.xpReward;
      state.totalXp += mission.xpReward;
      save.totalXp();
      
      toast(`Missão completada: ${mission.name} (+${mission.xpReward} XP)`);
    }
  }
  
  localStorage.setItem(missionKey, JSON.stringify(dailyProgress));
}
```

### 2. Sistema de Combos e Multiplicadores (Alta Prioridade)
**Por que:** Recompensa consistência e cria hábitos mais fortes

**Implementação:**
- Multiplicador de XP baseado em streak
- Bônus por registrar no mesmo horário
- Visual de combo ativo durante a entrada

**Código sugerido:**
```javascript
function calculateXpWithMultiplier(entry) {
  const baseXp = getXpForEntry(entry);
  const multiplier = calculateComboMultiplier(entry);
  const finalXp = Math.round(baseXp * multiplier);
  
  return {
    base: baseXp,
    multiplier: multiplier,
    final: finalXp,
    breakdown: getMultiplierBreakdown(multiplier)
  };
}

function calculateComboMultiplier(entry) {
  let multiplier = 1;
  let breakdown = [];
  
  // Streak bonus
  const streak = getStreakForDate(entry.date);
  if (streak >= 3) {
    multiplier += 0.1;
    breakdown.push(`Streak de ${streak} dias: +10%`);
  }
  if (streak >= 7) {
    multiplier += 0.2;
    breakdown.push(`Streak de 7+ dias: +20%`);
  }
  if (streak >= 30) {
    multiplier += 0.3;
    breakdown.push(`Streak de 30+ dias: +30%`);
  }
  
  // Time consistency bonus
  const entryHour = parseInt(entry.time.split(':')[0]);
  const recentEntries = state.entries.slice(-7); // Last 7 entries
  if (recentEntries.length >= 3) {
    const hours = recentEntries.map(e => parseInt(e.time.split(':')[0]));
    const avgHour = hours.reduce((a, b) => a + b, 0) / hours.length;
    
    if (Math.abs(entryHour - avgHour) <= 1) {
      multiplier += 0.15;
      breakdown.push('Consistência de horário: +15%');
    }
  }
  
  // Weekend warrior bonus
  const dayOfWeek = new Date(entry.date).getDay();
  if (dayOfWeek === 0 || dayOfWeek === 6) { // Weekend
    const weekendEntries = state.entries.filter(e => {
      const d = new Date(e.date);
      return d.getDay() === 0 || d.getDay() === 6;
    }).length;
    
    if (weekendEntries >= 4) { // Consistent weekend registration
      multiplier += 0.1;
      breakdown.push('Fim de semana consistente: +10%');
    }
  }
  
  return Math.min(multiplier, 2.0); // Max 2x
}

function getMultiplierBreakdown(multiplier) {
  // Return explanation of why multiplier is what it is
  // This can be shown to the user
}
```

### 3. Sistema de Níveis com Recompensas (Média Prioridade)
**Por que:** Dá objetivos de longo prazo e senso de progressão

**Implementação:**
- Recompensas desbloqueáveis por nível
- Preview das próximas recompensas
- Notificação ao atingir novo nível

**Código sugerido:**
```javascript
const LEVEL_REWARDS = {
  3: { 
    perk: 'basic_themes', 
    name: 'Temas Básicos', 
    description: 'Desbloqueie 3 temas de cores adicionais',
    unlocked: false
  },
  5: { 
    perk: 'activity_insights', 
    name: 'Insights de Atividades', 
    description: 'Veja quais atividades mais impactam seu humor',
    unlocked: false
  },
  8: { 
    perk: 'mood_patterns', 
    name: 'Padrões de Humor', 
    description: 'Análise de padrões semanais de humor',
    unlocked: false
  },
  10: { 
    perk: 'custom_backup', 
    name: 'Backup Personalizado', 
    description: 'Agende backups automáticos',
    unlocked: false
  },
  15: { 
    perk: 'advanced_stats', 
    name: 'Estatísticas Avançadas', 
    description: 'Gráficos detalhados e correlações',
    unlocked: false
  },
  20: { 
    perk: 'export_options', 
    name: 'Exportação Avançada', 
    description: 'Exporte para CSV, PDF e imagens',
    unlocked: false
  }
};

function checkLevelRewards() {
  const currentLevel = nivelDoXp(state.totalXp);
  const unlockedRewards = readJSON('diares.unlockedRewards', []);
  
  for (const [level, reward] of Object.entries(LEVEL_REWARDS)) {
    if (parseInt(level) <= currentLevel && !unlockedRewards.includes(reward.perk)) {
      unlockedRewards.push(reward.perk);
      reward.unlocked = true;
      
      toast(`Nível ${level} desbloqueado: ${reward.name}`);
      // Could show a modal with the reward details
    }
  }
  
  localStorage.setItem('diares.unlockedRewards', JSON.stringify(unlockedRewards));
}
```

### 4. Sistema de Badges Visual (Média Prioridade)
**Por que:** Torna as conquistas mais tangíveis e colecionáveis

**Implementação:**
- Ícones únicos para cada conquista
- Sistema de rareza (comum, raro, épico, lendário)
- Animações de desbloqueio
- Showcase de badges

**Código sugerido:**
```javascript
const ACHIEVEMENTS_EXTENDED = [
  // ... existing achievements ...
  {
    id: 'early_bird',
    name: 'Madrugador',
    description: 'Registre 10 entradas antes das 7h',
    icon: '🌅',
    rarity: 'rare',
    xpReward: 75,
    check: () => {
      const earlyEntries = state.entries.filter(e => {
        const hour = parseInt(e.time.split(':')[0]);
        return hour < 7;
      });
      return earlyEntries.length >= 10;
    }
  },
  {
    id: 'night_owl',
    name: 'Noturno',
    description: 'Registre 10 entradas depois das 22h',
    icon: '🦉',
    rarity: 'rare',
    xpReward: 75,
    check: () => {
      const lateEntries = state.entries.filter(e => {
        const hour = parseInt(e.time.split(':')[0]);
        return hour >= 22;
      });
      return lateEntries.length >= 10;
    }
  },
  {
    id: 'emotion_master',
    name: 'Mestre das Emoções',
    description: 'Use todos os 5 níveis de humor na mesma semana',
    icon: '🎭',
    rarity: 'epic',
    xpReward: 150,
    check: () => {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      
      const weekEntries = state.entries.filter(e => 
        new Date(e.date) >= oneWeekAgo
      );
      
      const levelsUsed = new Set();
      for (const entry of weekEntries) {
        const mood = state.moods.find(m => m.id === entry.mood);
        if (mood) levelsUsed.add(mood.level);
      }
      
      return levelsUsed.size === 5;
    }
  }
];

const RARITY_STYLES = {
  common: { color: '#9d97c7', glow: 'rgba(157, 151, 199, 0.3)' },
  rare: { color: '#4ad0e0', glow: 'rgba(74, 208, 224, 0.3)' },
  epic: { color: '#a855f7', glow: 'rgba(168, 85, 247, 0.3)' },
  legendary: { color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.3)' }
};

function renderAchievementBadge(achievement, unlocked = false) {
  const rarity = achievement.rarity || 'common';
  const style = RARITY_STYLES[rarity];
  
  return `
    <div class="achievement-badge ${unlocked ? 'unlocked' : 'locked'}" 
         style="${unlocked ? `color: ${style.color}; box-shadow: 0 0 20px ${style.glow}` : ''}">
      <div class="badge-icon">${achievement.icon || '🏆'}</div>
      <div class="badge-info">
        <div class="badge-name">${achievement.name}</div>
        <div class="badge-rarity" style="color: ${style.color}">${rarity}</div>
      </div>
    </div>
  `;
}
```

### 5. Sistema de Feedback Visual (Alta Prioridade)
**Por que:** Torna a gamificação mais satisfatória e imediata

**Implementação:**
- Animações de XP ganho
- Partículas ao desbloquear conquistas
- Visual de combo ativo
- Progress bars animadas

**CSS sugerido:**
```css
/* XP Gain Animation */
@keyframes xpGain {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.3); opacity: 0.8; }
  100% { transform: scale(1); opacity: 1; }
}

.xp-gain {
  animation: xpGain 0.4s ease-out;
}

/* Achievement Unlock Animation */
@keyframes achievementUnlock {
  0% { transform: scale(0) rotate(-180deg); opacity: 0; }
  50% { transform: scale(1.2) rotate(10deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

.achievement-unlock {
  animation: achievementUnlock 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Combo Multiplier Display */
.combo-active {
  background: linear-gradient(135deg, var(--accent), var(--accent-strong));
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(136, 117, 255, 0.4); }
  50% { box-shadow: 0 0 0 10px rgba(136, 117, 255, 0); }
}

/* Streak Fire Animation */
@keyframes fireGlow {
  0%, 100% { filter: drop-shadow(0 0 5px #f59e0b); }
  50% { filter: drop-shadow(0 0 15px #ef4444); }
}

.streak-fire {
  animation: fireGlow 1s infinite;
}

/* Progress Bar Animation */
@keyframes progressFill {
  from { width: 0%; }
}

.progress-animated {
  animation: progressFill 0.8s ease-out;
}
```

## Exemplo de Integração

```javascript
// Função modificada para salvar entrada com nova gamificação
function saveEntry(entry) {
  // ... existing save logic ...
  
  // Calculate XP with multiplier
  const xpResult = calculateXpWithMultiplier(entry);
  state.totalXp += xpResult.final;
  save.totalXp();
  
  // Check daily missions
  checkDailyMissions(entry);
  
  // Check achievements
  checkAndAwardAchievements();
  
  // Check level rewards
  checkLevelRewards();
  
  // Show feedback
  showXpGainFeedback(xpResult);
  
  // Update UI
  renderXpPanel();
  renderDailyMissions();
}
```

## Roadmap de Implementação

### Fase 1 (Semanal 1-2)
1. Sistema de missões diárias
2. Sistema de multiplicadores de XP
3. Feedback visual básico

### Fase 2 (Semanal 3-4)
1. Sistema de níveis com recompensas
2. Badges visuais melhorados
3. Animações avançadas

### Fase 3 (Semanal 5-6)
1. Sistema de completismo
2. Eventos sazonais
3. Personalização por nível

## Considerações de Performance

- Manter cálculos de gamificação leves
- Cache de resultados de streak
- Lazy loading de animações
- LocalStorage otimizado para dados de gamificação

## Considerações de UX

- Não sobrecarregar o usuário com notificações
- Manter o foco no diário, não na gamificação
- Opção de desabilitar elementos de gamificação
- Progresso visível mas não intrusivo