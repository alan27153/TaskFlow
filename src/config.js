
export const PORT = process.env.PORT || 4000;
export const MONGODB_URI = process.env.MONGODB_URI;  // ← sin fallback

export const TOKEN_SECRET = process.env.TOKEN_SECRET || "secret";  // puedes dejar o cambiar por algo más largo
export const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
