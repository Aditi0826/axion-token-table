"use client";

import { useEffect, useMemo, useState } from "react";
import { tokens as mockTokens } from "./data";
import { formatCurrency, formatNumber } from "../../../lib/format";
import { Sparklines, SparklinesLine, SparklinesSpots } from "react-sparklines";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import clsx from "clsx";

/* ================= TYPES ================= */
type Token = {
  symbol: string;
  name: string;
  price: number;
  volume: number;
  trend: number[];
  changePercent: number;
};

export default function TokenTable() {
  const [tokens, setTokens] = useState<Token[]>(
    mockTokens.map((t) => ({ ...t, changePercent: 0 }))
  );

  /* ============ LIVE PRICE MOCK ============ */
  useEffect(() => {
    const id = setInterval(() => {
      setTokens((prev) =>
        prev.map((t) => {
          const delta = (Math.random() - 0.5) * t.price * 0.02;
          const newPrice = Math.max(t.price + delta, 0);

          return {
            ...t,
            price: +newPrice.toFixed(2),
            trend: [...t.trend.slice(-20), newPrice],
            changePercent:
              t.price === 0 ? 0 : ((newPrice - t.price) / t.price) * 100,
          };
        })
      );
    }, 2000);

    return () => clearInterval(id);
  }, []);

  /* ============== SUMMARY ============== */
  const summary = useMemo(() => {
    const marketCap = tokens.reduce(
      (sum, t) => sum + t.price * t.volume,
      0
    );
    const totalVolume = tokens.reduce((sum, t) => sum + t.volume, 0);

    const biggestGainer =
      tokens.length === 0
        ? null
        : tokens.reduce((a, b) =>
            b.changePercent > a.changePercent ? b : a
          );

    const biggestLoser =
      tokens.length === 0
        ? null
        : tokens.reduce((a, b) =>
            b.changePercent < a.changePercent ? b : a
          );

    return { marketCap, totalVolume, biggestGainer, biggestLoser };
  }, [tokens]);

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#070b14] via-[#0c1222] to-[#05070d] text-zinc-200">
      <div className="mx-auto max-w-[1400px] px-6 py-10 w-full">
        {/* ================= HEADER ================= */}
        <header className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-white">
            Crypto Dashboard
          </h1>
          <span className="text-zinc-400 text-sm">
            Real-time market overview
          </span>
        </header>

        {/* ================= SUMMARY CARDS ================= */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Market Cap", value: formatCurrency(summary.marketCap) },
            { label: "Total Volume", value: formatNumber(summary.totalVolume) },
            {
              label: "Biggest Gainer",
              value: summary.biggestGainer
                ? `${summary.biggestGainer.symbol} +${summary.biggestGainer.changePercent.toFixed(2)}%`
                : "—",
            },
            {
              label: "Biggest Loser",
              value: summary.biggestLoser
                ? `${summary.biggestLoser.symbol} ${summary.biggestLoser.changePercent.toFixed(2)}%`
                : "—",
            },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition"
            >
              <div className="text-xs uppercase tracking-wide text-zinc-400">
                {card.label}
              </div>
              <div className="mt-2 text-2xl font-bold text-white">
                {card.value}
              </div>
            </div>
          ))}
        </section>

        {/* ================= TABLE ================= */}
        <section className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <table className="w-full border-collapse text-zinc-200">
            <thead className="bg-white/10 text-zinc-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">Token</th>
                <th className="px-6 py-4 text-right">Price</th>
                <th className="px-6 py-4 text-right">Volume</th>
                <th className="px-6 py-4 text-right">Change</th>
                <th className="px-6 py-4 text-center">Trend</th>
              </tr>
            </thead>

            <tbody>
              {tokens.map((t, i) => {
                const up =
                  t.trend[t.trend.length - 1] >=
                  t.trend[t.trend.length - 2];

                return (
                  <tr
                    key={t.symbol}
                    className={clsx(
                      "transition hover:bg-white/10",
                      i % 2 === 0 ? "bg-black/20" : "bg-black/10"
                    )}
                  >
                    {/* TOKEN */}
                    <td className="px-6 py-5">
                      <div className="text-lg font-semibold text-white">
                        {t.symbol}
                      </div>
                      <div className="text-sm text-zinc-400">
                        {t.name}
                      </div>
                    </td>

                    {/* PRICE */}
                    <td className="px-6 py-5 text-right font-mono">
                      <span
                        className={clsx(
                          "inline-flex items-center gap-1 font-bold",
                          up ? "text-emerald-400" : "text-red-400"
                        )}
                      >
                        {formatCurrency(t.price)}
                        {up ? <FaArrowUp /> : <FaArrowDown />}
                      </span>
                    </td>

                    {/* VOLUME */}
                    <td className="px-6 py-5 text-right text-zinc-300">
                      {formatNumber(t.volume)}
                    </td>

                    {/* CHANGE */}
                    <td className="px-6 py-5 text-right font-semibold">
                      <span
                        className={
                          up ? "text-emerald-400" : "text-red-400"
                        }
                      >
                        {t.changePercent.toFixed(2)}%
                      </span>
                    </td>

                    {/* TREND */}
                    <td className="px-6 py-5">
                      <div className="flex justify-center">
                        <Sparklines data={t.trend} width={120} height={36}>
                          <SparklinesLine
                            color={up ? "#34D399" : "#F87171"}
                            style={{ strokeWidth: 3 }}
                          />
                          <SparklinesSpots />
                        </Sparklines>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
}
