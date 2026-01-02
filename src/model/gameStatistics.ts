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
}

export interface GameStatistic {
    gameId: string;
    completion: number;
    lastPlayed: string;
    hoursPlayed: number;
    totalAchievements: number;
    unlockedAchievements: number;
}