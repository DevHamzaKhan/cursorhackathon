export type RiskScore = 1 | 2 | 3 | 4 | 5;

export type StrategyAllocation = {
  label: string;
  percent: number;
};

export type InvestmentStrategy = {
  id: string;
  name: string;
  summary: string;
  volatility: "Low" | "Low-Medium" | "Medium" | "High";
  allocation: StrategyAllocation[];
};

const toMonths = (value: number, unit: string): number => {
  if (unit === "weeks") return Math.max(1, Math.round(value / 4));
  if (unit === "years") return value * 12;
  return value;
};

export function buildStrategies(
  riskScore: RiskScore,
  timelineValue: number,
  timelineUnit: string,
  availableToInvest: number,
): InvestmentStrategy[] {
  const timelineMonths = toMonths(timelineValue, timelineUnit);
  const longTimeline = timelineMonths >= 60;
  const shortTimeline = timelineMonths <= 18;
  const capitalHint =
    availableToInvest < 500
      ? "Start with small automatic contributions each month."
      : "Use recurring deposits to keep investing consistent.";

  const conservative: InvestmentStrategy = {
    id: "conservative-core",
    name: "Conservative Core",
    summary: `${capitalHint} Prioritizes stability using bond-heavy index funds and broad market diversification.`,
    volatility: "Low",
    allocation: [
      { label: "Bond ETF", percent: 55 },
      { label: "Global Equity ETF", percent: 25 },
      { label: "Canadian Equity ETF", percent: 10 },
      { label: "Cash / High-Interest ETF", percent: 10 },
    ],
  };

  const balanced: InvestmentStrategy = {
    id: "balanced-index",
    name: "Balanced Index",
    summary:
      "A mix of growth and protection using mostly low-cost index funds, suitable for steady long-term goals.",
    volatility: "Low-Medium",
    allocation: [
      { label: "Global Equity ETF", percent: 45 },
      { label: "US Equity ETF", percent: 20 },
      { label: "Bond ETF", percent: 25 },
      { label: "Dividend ETF", percent: 10 },
    ],
  };

  const growth: InvestmentStrategy = {
    id: "growth-tilt",
    name: "Growth Tilt",
    summary:
      "Targets higher returns with equity-heavy ETFs and a small individual stock sleeve for conviction picks.",
    volatility: "High",
    allocation: [
      { label: "Global Equity ETF", percent: 45 },
      { label: "US Tech / Growth ETF", percent: 25 },
      { label: "Canadian Equity ETF", percent: 15 },
      { label: "Individual Stocks", percent: 10 },
      { label: "Bond ETF", percent: 5 },
    ],
  };

  if (shortTimeline || riskScore <= 2) {
    return [conservative, balanced, growth];
  }

  if (riskScore >= 4 && longTimeline) {
    return [balanced, growth, conservative];
  }

  return [balanced, conservative, growth];
}
