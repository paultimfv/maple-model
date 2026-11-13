// GET /api/ask-context → the model's inputs and method as text, read by the "Ask AI" assistant.
import { modelInputs } from "@/lib/queries";
import { fromJson, contextResponse } from "@/lib/ask-context";

export const revalidate = 21600; // data updates daily; cache 6h so each view does not query Neon

export async function GET() {
  const inp = await modelInputs();
  return contextResponse([
    `# SYRUP valuation model (syrupmodel.paultimofeev.com)
Interactive model of Maple Finance's SYRUP token. Starting inputs come from onchain data (Ethereum, Robinhood Chain); visitors can change them on the page.
Method:
core deposits = stablecoin supply × Maple core share
syrupUSDG on Earn = Robinhood Earn TVL × syrupUSDG share of Earn
revenue = avg core deposits × core take rate + avg syrupUSDG × 0.746% (lenders 4.95%, Maple keeps 13.1% of interest) + offchain revenue
buybacks = revenue × 10% / 20% / 30% (MIP-021 tiers: monthly revenue < $1.5M / < $2M / above)
market cap = revenue × P/S; price = market cap ÷ circulating supply
Years: 2026 TTM, 2027E-2030E. 2027 and 2029 stablecoin supply are geometric midpoints of the adjacent years.
The answers use the starting (default) inputs below; a visitor's own edits on the page aren't visible to the assistant.
`,
    fromJson("Model starting inputs", inp),
  ]);
}
