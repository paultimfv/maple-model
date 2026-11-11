import Model from "@/components/model";
import { Diagrams } from "@/components/exhibit";

export default function Page() {
  return (
    <div className="page page-solo">
      <main className="page-main">
        <header className="hero">
          <h1 className="hero-t">SYRUP model</h1>
          <p className="hero-s"><span className="live">Base model of <b>10 Nov 2026</b></span><span>Actuals to 31 Oct 2026</span><span>Move the settings to change the forecast</span></p>
        </header>

        <Model />

        <section className="blk">
          <h2 className="blk-t">Where the revenue comes from</h2>
          <Diagrams figs={[{ id: "d6", title: "Revenue to buybacks", lede: "Every revenue line adds up to one monthly number. MIP-021 sends a tiered share of it to SYRUP buybacks.", source: "maple.finance/transparency; onchain fees and buyback wallet (Ethereum)" }]} />
        </section>

        <section className="blk blk-data">
          <h2 className="blk-t">Data and method</h2>
          <div className="method-b">
            <p><span className="text-ink">Chain.</span> Stablecoin supply → yield-bearing stablecoins (share of supply) → syrupUSD (Maple&apos;s share of those) → loan book (deposits, 1.26× syrupUSD as in 2026) → loans (× utilization) → revenue (average loans over the year × take rate) → buybacks (MIP-021: 10% of monthly revenue under $1.5M, 20% to $2M, 30% above) → FDV (revenue × P/S) → price (FDV ÷ circulating supply).</p>
            <p><span className="text-ink">Actuals.</span> 2024, 2025 and 2026 to 31 Oct, from maple-pipeline and Maple&apos;s reported revenue. The 2026 take rate is annualised (365 ÷ 304 days). Stablecoin supply compounds at a constant rate to the 2030 setting. Not investment advice.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
