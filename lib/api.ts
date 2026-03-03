import { PortfolioData } from "./types";

const API_URL = "https://portfoliocms-ig8a.onrender.com/api/public/portfolio";

export async function getPortfolioData(): Promise<PortfolioData> {
  const res = await fetch(API_URL, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch portfolio data");
  }

  return res.json();
}