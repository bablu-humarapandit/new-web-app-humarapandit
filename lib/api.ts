const API_URL =
  (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_API_URL) ||
  'http://localhost:8000';

export async function geocode(place: string) {
  try {
    const r = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(place)}`,
      { headers: { 'Accept-Language': 'en' } }
    );
    const d = await r.json();
    if (d && d[0]) return { lat: parseFloat(d[0].lat), lon: parseFloat(d[0].lon) };
  } catch {
    /* fall through */
  }
  return { lat: null, lon: null };
}

export interface ChartResponse {
  chart_id: string;
  user_id?: string;
  opening?: string;
  domain_chips?: string[];
}

export async function calculateChart(payload: {
  name: string;
  dob: string;
  time: string;
  place: string;
  lat: number | null;
  lon: number | null;
  utc_offset: number;
  referral_code: string | null;
}): Promise<ChartResponse> {
  const r = await fetch(`${API_URL}/chart/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error('Chart calculation failed');
  return r.json();
}

export interface ChatRequest {
  user_id: string | null;
  chart_id: string;
  message: string;
  session_history: { role: 'user' | 'zodex'; message: string }[];
}

export interface ContentBlockData {
  type: string;
  periods?: { lord?: string; label?: string; start: string; end: string; is_current?: boolean }[];
  items?: { label?: string; value?: string; left?: string; right?: string }[];
  left_label?: string;
  right_label?: string;
  planets?: { planet: string; house: number; sign?: string }[];
  transits?: { planet: string; effect: string; until: string }[];
  chart_type?: string;
  lagna?: string;
  key_placements?: { planet: string; sign: string; house: number }[];
}

export interface ChatResponse {
  answer: string;
  deeper_layer?: string;
  closing_hook?: string;
  content_blocks?: ContentBlockData[];
  follow_up_questions?: string[];
  domain_chips?: string[];
  paywall_triggered?: boolean;
}

export async function sendChat(payload: ChatRequest): Promise<ChatResponse> {
  const r = await fetch(`${API_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return r.json();
}
