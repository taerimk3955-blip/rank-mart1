import { marketHandler } from "../../worker/market.mjs";

const PUBLIC_ORIGIN = "https://taerimk3955-blip.github.io";
const API_ORIGIN = "https://rank-mart-pixel.netlify.app";
const cors = {
  "Access-Control-Allow-Origin": PUBLIC_ORIGIN,
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Accept",
};

export default async (request: Request) => {
  const origin = request.headers.get("Origin");
  // Fixed CORS value allows the Pages UI without exposing credentials.
  // Origin checks are not authentication; the edge rate limit and cache protect usage.
  if (origin && origin !== PUBLIC_ORIGIN && origin !== API_ORIGIN) {
    return new Response(null, { status: 403, headers: {"Cache-Control": "no-store"} });
  }
  if (request.method === "OPTIONS") {
    return new Response(null, {status: 204, headers: {...cors, "Access-Control-Max-Age": "3600"}});
  }
  // Do not let arbitrary query strings generate unlimited cache keys.
  if (new URL(request.url).search) {
    return new Response(JSON.stringify({code:"INVALID_QUERY"}), {
      status:400, headers:{...cors,"Content-Type":"application/json","Cache-Control":"no-store"}
    });
  }
  const response = await marketHandler(request, {
    GENRANK_API_KEY: Netlify.env.get("GENRANK_API_KEY"),
  });
  for (const [key, value] of Object.entries(cors)) response.headers.set(key,value);
  if (response.ok) {
    response.headers.set("Netlify-CDN-Cache-Control", "public, durable, s-maxage=21600");
    response.headers.set("Cache-Control", "public, max-age=300");
  } else if (response.status === 503) {
    // Cache temporary upstream failure briefly to prevent retry storms.
    response.headers.set("Netlify-CDN-Cache-Control", "public, durable, s-maxage=60");
  }
  return response;
};
export const config = {
  path: "/api/market",
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
