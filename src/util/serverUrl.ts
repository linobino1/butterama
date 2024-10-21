export const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ??
  'http://localhost:3000'
