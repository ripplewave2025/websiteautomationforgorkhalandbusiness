const SUPABASE_URL = "https://YOUR_PROJECT_ID.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_PUBLIC_ANON_KEY";

function isPlaceholder(value) {
  return !value || value.includes("YOUR_");
}

let client;

window.upeshSupabase = {
  isReady() {
    return (
      typeof window.supabase !== "undefined" &&
      !isPlaceholder(SUPABASE_URL) &&
      !isPlaceholder(SUPABASE_ANON_KEY)
    );
  },
  getClient() {
    if (!this.isReady()) {
      throw new Error("Supabase is not configured.");
    }

    if (!client) {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }

    return client;
  },
};
