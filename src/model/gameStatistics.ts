export interface GameStatistics {
    totalGamesPlayed: number;
    totalWins: number;
    totalLosses: number;
    totalDraws: number;
    lastPlayed: string | null;
    totalHoursPlayed: number;
}

export interface StatisticSummary {
    totalGames: number;
    totalHoursPlayed: number;
    totalAchievementsUnlocked: number;
    totalAchievements: number;
    games: GameStatistic[];
    totalHoursPlayedAllGames: number;
    averageHoursPlayed: number;
    totalDaysPlayed: number;
    highestWinLossGame: GameWinLoss | null;
}

export interface GameStatistic {
    gameId: string;
    completion: number;
    lastPlayed: string;
    hoursPlayed: number;
    totalAchievements: number;
    unlockedAchievements: number;
    wins: number;
    losses: number;
    draws: number;
}

export interface GameWinLoss {
    gameId: string;
    gameName: string;
    winLossRatio: number;
}

export interface ProfileStatistic {
    totalPlaytime: number;
    mostPlayedGameId: string | null;
    completion: number;
    totalGames: number;
}