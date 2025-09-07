// # # # STATISTICS # # #

interface BaseStatisticForMonth {
  id: string;
  key: string;
  total: number;
  monthName: string; // formato: YYYY-MM
  monthNumber: number;
  year: number;
  day1: number;
  day2: number;
  day3: number;
  day4: number;
  day5: number;
  day6: number;
  day7: number;
  day8: number;
  day9: number;
  day10: number;
  day11: number;
  day12: number;
  day13: number;
  day14: number;
  day15: number;
  day16: number;
  day17: number;
  day18: number;
  day19: number;
  day20: number;
  day21: number;
  day22: number;
  day23: number;
  day24: number;
  day25: number;
  day26: number;
  day27: number;
  day28: number;
  day29: number;
  day30: number;
  day31: number;
  entityId?: string | null;
  entityType?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface BaseStatisticForYear {
  id: string;
  key: string;
  total: number;
  year: number;
  month1: number;
  month2: number;
  month3: number;
  month4: number;
  month5: number;
  month6: number;
  month7: number;
  month8: number;
  month9: number;
  month10: number;
  month11: number;
  month12: number;
  entityId?: string | null;
  entityType?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface StatisticUserForMonth extends BaseStatisticForMonth {
  objectMaster: "USER";
}

export interface StatisticCountryForMonth extends BaseStatisticForMonth {
  objectMaster: "COUNTRY";
}

export interface StatisticSubscriptionPlanForMonth extends BaseStatisticForMonth {
  objectMaster: "SUBSCRIPTION_PLAN";
}

export interface StatisticSystemForMonth extends BaseStatisticForMonth {
  objectMaster: "SYSTEM";
}

export interface StatisticUserForYear extends BaseStatisticForYear {
  objectMaster: "USER";
}

export interface StatisticCountryForYear extends BaseStatisticForYear {
  objectMaster: "COUNTRY";
}

export interface StatisticSubscriptionPlanForYear extends BaseStatisticForYear {
  objectMaster: "SUBSCRIPTION_PLAN";
}

export interface StatisticSystemForYear extends BaseStatisticForYear {
  objectMaster: "SYSTEM";
}