import { useMemo, useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Footer from "../Footer";
import Navbar from "../Navbar";

const frequencies = {
  yearly: 1,
  "half-yearly": 2,
  quarterly: 4,
  monthly: 12,
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [frequency, setFrequency] = useState("yearly");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const maxChartValue = useMemo(
    () => Math.max(0, ...(result?.chartData.map((point) => point.amount) ?? [])),
    [result],
  );

  const calculateInterest = (event) => {
    event.preventDefault();

    const amount = Number(principal);
    const annualRate = Number(rate);
    const duration = Number(years);
    const periodsPerYear = frequencies[frequency];

    if (amount <= 0 || annualRate < 0 || duration <= 0) {
      setError("Enter a positive principal and duration, and a non-negative rate.");
      setResult(null);
      return;
    }

    const decimalRate = annualRate / 100;
    const futureValue =
      amount * Math.pow(1 + decimalRate / periodsPerYear, periodsPerYear * duration);
    const chartData = Array.from({ length: Math.ceil(duration) + 1 }, (_, year) => {
      const elapsedYears = Math.min(year, duration);
      return {
        year: `Year ${elapsedYears}`,
        amount: Math.round(
          amount *
            Math.pow(
              1 + decimalRate / periodsPerYear,
              periodsPerYear * elapsedYears,
            ),
        ),
      };
    });

    if (chartData.at(-1)?.year !== `Year ${duration}`) {
      chartData.push({ year: `Year ${duration}`, amount: Math.round(futureValue) });
    }

    setError("");
    setResult({
      futureValue,
      interestEarned: futureValue - amount,
      chartData,
    });
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-100 dark:bg-[#121212] py-32 px-4 lg:px-16">
        <Motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Compound Interest Calculator
          </h1>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Estimate how your investment grows when interest is added back to
            the principal over time.
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <section className="bg-white dark:bg-black p-6 rounded-2xl shadow-xl">
            <h2 className="text-gray-900 dark:text-white font-semibold mb-4 text-center">
              Investment Growth Over Time
            </h2>
            {result ? (
              <ResponsiveContainer width="100%" height={400}>
                <LineChart
                  data={result.chartData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
                >
                  <CartesianGrid strokeDasharray="4 4" stroke="#d1d5db" />
                  <XAxis
                    dataKey="year"
                    angle={-20}
                    textAnchor="end"
                    height={60}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    width={80}
                    domain={[0, Math.ceil(maxChartValue * 1.05)]}
                    tickFormatter={(value) =>
                      value >= 100000
                        ? `${(value / 100000).toFixed(1)}L`
                        : value >= 1000
                          ? `${Math.round(value / 1000)}K`
                          : value
                    }
                  />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    name="Future value"
                    stroke="#10B981"
                    strokeWidth={3}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[400px] flex items-center justify-center text-center text-gray-500 dark:text-gray-400">
                Enter your investment details to visualize compound growth.
              </div>
            )}
          </section>

          <Motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            onSubmit={calculateInterest}
            className="bg-white dark:bg-black rounded-2xl p-8 shadow-xl space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="text-gray-700 dark:text-gray-300">
                Principal Amount (INR)
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={principal}
                  onChange={(event) => setPrincipal(event.target.value)}
                  className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-[#121212] text-gray-900 dark:text-white"
                />
              </label>

              <label className="text-gray-700 dark:text-gray-300">
                Annual Interest Rate (%)
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={rate}
                  onChange={(event) => setRate(event.target.value)}
                  className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-[#121212] text-gray-900 dark:text-white"
                />
              </label>

              <label className="text-gray-700 dark:text-gray-300">
                Time Period (Years)
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  required
                  value={years}
                  onChange={(event) => setYears(event.target.value)}
                  className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-[#121212] text-gray-900 dark:text-white"
                />
              </label>

              <label className="text-gray-700 dark:text-gray-300">
                Compounding Frequency
                <select
                  value={frequency}
                  onChange={(event) => setFrequency(event.target.value)}
                  className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-[#121212] text-gray-900 dark:text-white"
                >
                  <option value="yearly">Yearly</option>
                  <option value="half-yearly">Half-yearly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </label>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Calculate
            </button>

            {result && (
              <section
                aria-live="polite"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-400 dark:border-emerald-800 rounded-lg"
              >
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Future Value</p>
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(result.futureValue)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Interest Earned</p>
                  <p className="text-xl font-semibold text-emerald-700 dark:text-emerald-300">
                    {formatCurrency(result.interestEarned)}
                  </p>
                </div>
              </section>
            )}
          </Motion.form>
        </div>
      </main>
      <Footer />
    </>
  );
}
