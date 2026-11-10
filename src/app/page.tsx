import { modelInputs } from "@/lib/queries";
import Model from "@/components/model";
import { Diagrams } from "@/components/exhibit";
import { fmtUsd, fmtPct } from "@/lib/fmt";

export const dynamic = "force-dynamic";

export default async function Page() {
  const inp = await modelInputs();
  return (
    <div className="page page-solo">
      <main className="page-main">
        <header className="hero">
          <h1 className="hero-t">SYRUP model</h1>
          <p className="hero-l">Maple&apos;s revenue is the dollars it lends times the cut it keeps. This grows the dollars with the stablecoin market and Robinhood Earn, applies Maple&apos;s measured take rates, and prices SYRUP at a revenue multiple. Move the sliders to test your own view.</p>
          <p className="hero-s"><span className="live">Inputs as of <b>{inp.asOf}</b></span><span>maple-pipeline, onchain</span><span>Updated daily</span></p>
        </header>

        <p className="lead-f">Today SYRUP is <b>${inp.price.toFixed(3)}</b>, a <b>{fmtUsd(inp.mcap)}</b> market cap at <b>{(inp.mcap / inp.ttmRevenue).toFixed(1)}x</b> Maple&apos;s trailing-year revenue of <b>{fmtUsd(inp.ttmRevenue)}</b>. That revenue is <b>{fmtUsd(inp.deposits)}</b> of deposits at a <b>{(inp.takeRateQ * 100).toFixed(2)}%</b> take rate, plus offchain. Below, the same sum run to 2030.</p>

        <Model inp={inp} />

        <section className="blk">
          <h2 className="blk-t">Where the revenue comes from</h2>
          <p className="blk-l">The model&apos;s revenue lines, as they run through Maple today. Select a box to trace it.</p>
          <Diagrams figs={[{ id: "d6", title: "Revenue to buybacks", lede: "Four sources add up to one monthly number. MIP-021 sends a tiered share of it to SYRUP buybacks.", source: "maple.finance/transparency; onchain fees and buyback wallet (Ethereum)" }]} />
        </section>

        <section className="blk blk-data">
          <h2 className="blk-t">Data and method</h2>
          <div className="method-b">
            <p><span className="text-ink">Model.</span> Core deposits = stablecoins × Maple&apos;s core share. syrupUSDG on Earn = Earn TVL × syrupUSDG&apos;s share of Earn. Revenue = average core deposits × core take rate + average syrupUSDG × Maple&apos;s fee (0.746%: lenders earn 4.95%, Maple keeps 13.1% of interest) + offchain revenue. Buybacks follow MIP-021 (10% of monthly revenue under $1.5M, 20% to $2M, 30% above). Market cap = revenue × P/S; price = market cap ÷ circulating supply.</p>
            <p><span className="text-ink">Today&apos;s inputs.</span> Stablecoins {fmtUsd(inp.stablecoins)}; Maple deposits {fmtUsd(inp.deposits)} (onchain, latest month-end); syrupUSDG on Robinhood Chain {fmtUsd(inp.syrupOnEarn)}; Earn TVL {fmtUsd(inp.earnTvl)}; trailing-12m revenue {fmtUsd(inp.ttmRevenue)} ({fmtUsd(inp.ttmOnchain)} onchain + {fmtUsd(inp.ttmOffchain)} offchain); core take rate {fmtPct(inp.takeRateQ)} (last 3 months); market cap {fmtUsd(inp.mcap)}; circulating supply {(inp.supply / 1e6).toFixed(0)}M.</p>
            <p><span className="text-ink">Paths.</span> 2027 and 2029 stablecoins sit at the geometric midpoint of the years around them. Earn TVL grows at the constant rate that reaches the 2030 setting. Not investment advice.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
