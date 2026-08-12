// ================================================
//  RapidAPI Football Prediction Service
// ================================================
const PREDICTION_BASE = "https://football-prediction-api.p.rapidapi.com/api/v2";
const API_KEY = "b9c6883414msh11dde2eba098703p1a13fdjsne11249e78db1";

const predictionHeaders = () => ({
  "x-rapidapi-key": API_KEY,
  "x-rapidapi-host": "football-prediction-api.p.rapidapi.com",
  "Content-Type": "application/json",
});

export interface ApiRawPrediction {
  id?: string | number;
  league?: string;
  home_team?: string;
  away_team?: string;
  home_score?: number | string;
  away_score?: number | string;
  prediction?: string;
  odds?: number | string;
  confidence?: number | string;
  kickoff?: string;
  status?: string;
  market?: string;
  [key: string]: unknown;
}

async function parseApiResponse(res: Response) {
  const text = await res.text();
  const contentType = res.headers.get("content-type") || "";

  let parsed: any = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
  }

  if (!res.ok) {
    const details =
      typeof parsed === "string"
        ? parsed.slice(0, 180)
        : JSON.stringify(parsed).slice(0, 180);
    throw new Error(`HTTP ${res.status} ${res.statusText}${details ? ` — ${details}` : ""}`);
  }

  if (typeof parsed === "string" && !contentType.includes("json")) {
    throw new Error("API returned a non-JSON response. This is often caused by CORS, rate-limits, or an upstream gateway challenge.");
  }

  return parsed;
}

async function predictionFetch(url: string, params?: Record<string, string>): Promise<any> {
  const queryString = params ? `?${new URLSearchParams(params).toString()}` : "";
  const res = await fetch(`${PREDICTION_BASE}${url}${queryString}`, {
    method: "GET",
    headers: predictionHeaders(),
  });
  return parseApiResponse(res);
}

export async function fetchFederations() {
  const data = await predictionFetch("/list-federations");
  const list = Array.isArray(data) ? data : (data?.data ?? data?.results ?? []);
  return list.map((item: any) => item.name || item.code || item.id).filter(Boolean);
}

export async function fetchMarkets() {
  const data = await predictionFetch("/list-markets");
  const list = Array.isArray(data) ? data : (data?.data ?? data?.results ?? []);
  return list.map((item: any) => item.name || item.value || item.id).filter(Boolean);
}

export async function fetchPredictions(federation: string, market: string, isoDate: string) {
  const data = await predictionFetch("/predictions", {
    federation,
    market,
    iso_date: isoDate,
  });
  const list = Array.isArray(data) ? data : (data?.data ?? data?.predictions ?? []);
  return list as ApiRawPrediction[];
}

// ================================================
//  BetiGolo Predictions & Previous Results API
// ================================================
const BETIGOLO_BASE = "https://betigolo-predictions.p.rapidapi.com";

const betiGoloHeaders = () => ({
  "x-rapidapi-key": API_KEY,
  "x-rapidapi-host": "betigolo-predictions.p.rapidapi.com",
  "Content-Type": "application/json",
});

export interface BetiGoloResult {
  id?: string | number;
  sport?: string;
  country?: string;
  league?: string;
  competition?: string;
  competition_name?: string;
  competition_cluster?: string;
  date?: string;
  kickoff?: string;
  start_date?: string;
  home_team?: string;
  homeTeam?: string;
  home?: string;
  away_team?: string;
  awayTeam?: string;
  away?: string;
  result?: string;
  score?: string;
  home_score?: number | string;
  away_score?: number | string;
  ft_score?: string;
  tip?: string;
  prediction?: string;
  favorite?: string;
  market?: string;
  odds?: number | string;
  fair_odd?: number | string;
  bet_odd?: number | string;
  fair_odds?: number | string;
  bet_odds?: number | string;
  ev?: number | string;
  expected_value?: number | string;
  profit?: number | string;
  confidence?: number | string;
  status?: string;
  [key: string]: unknown;
}

export interface BetiGoloApiResponse {
  results: BetiGoloResult[];
  rawJson: any;
  fetchedAt: string;
}

export async function fetchBetiGoloSample(): Promise<BetiGoloApiResponse> {
  const res = await fetch(`${BETIGOLO_BASE}/sample`, {
    method: "GET",
    headers: betiGoloHeaders(),
  });

  const raw = await parseApiResponse(res);

  let list: BetiGoloResult[];
  if (Array.isArray(raw)) {
    list = raw;
  } else if (raw && typeof raw === "object") {
    list = raw.data ?? raw.results ?? raw.predictions ?? raw.tips ?? raw.sample ?? [];
    if (!Array.isArray(list)) {
      list = [raw as BetiGoloResult];
    }
  } else {
    list = [];
  }

  return {
    results: list,
    rawJson: raw,
    fetchedAt: new Date().toISOString(),
  };
}

// ================================================
//  Helper: normalize BetiGolo result into
//  a consistent display-friendly shape
// ================================================
export interface NormalizedResult {
  id: string;
  sport: string;
  country: string;
  league: string;
  date: string;
  homeTeam: string;
  awayTeam: string;
  score: string;
  tip: string;
  market: string;
  fairOdd: number;
  betOdd: number;
  ev: number;
  profit: number;
  status: "won" | "lost" | "pending" | "unknown";
}

export function normalizeBetiGoloResult(r: BetiGoloResult, idx: number): NormalizedResult {
  const getString = (...keys: string[]) => {
    for (const k of keys) {
      const v = (r as any)[k];
      if (v !== undefined && v !== null && v !== "") return String(v);
    }
    return "";
  };

  const getNum = (...keys: string[]) => {
    for (const k of keys) {
      const v = (r as any)[k];
      if (v !== undefined && v !== null && v !== "") return Number(v) || 0;
    }
    return 0;
  };

  let score = getString("score", "ft_score", "result");
  if (!score && (r.home_score !== undefined || r.away_score !== undefined)) {
    score = `${r.home_score ?? "?"} - ${r.away_score ?? "?"}`;
  }

  let status: NormalizedResult["status"] = "unknown";
  const rawStatus = getString("status", "result").toLowerCase();
  if (rawStatus.includes("won") || rawStatus.includes("win") || rawStatus.includes("green")) {
    status = "won";
  } else if (rawStatus.includes("lost") || rawStatus.includes("lose") || rawStatus.includes("red")) {
    status = "lost";
  } else if (rawStatus.includes("pending") || rawStatus.includes("upcoming")) {
    status = "pending";
  }

  if (!(score && /\d/.test(score) && score.includes("-"))) {
    if (score === "won" || score === "lost") {
      score = "";
    }
  }

  return {
    id: String(r.id ?? idx),
    sport: getString("sport") || "Football",
    country: getString("country", "competition_cluster") || "—",
    league: getString("league", "competition", "competition_name") || "Unknown League",
    date: getString("date", "kickoff", "start_date") || "—",
    homeTeam: getString("home_team", "homeTeam", "home") || "Home",
    awayTeam: getString("away_team", "awayTeam", "away") || "Away",
    score,
    tip: getString("tip", "prediction", "favorite") || "—",
    market: getString("market") || "classic",
    fairOdd: getNum("fair_odd", "fair_odds"),
    betOdd: getNum("bet_odd", "bet_odds", "odds"),
    ev: getNum("ev", "expected_value"),
    profit: getNum("profit"),
    status,
  };
}
