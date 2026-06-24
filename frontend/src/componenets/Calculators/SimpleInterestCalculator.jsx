import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import Navbar from "../Navbar";
import Footer from "../Footer";

export default function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [interest, setInterest] = useState(null);
  const [totalAmount, setTotalAmount] = useState(null);
  const [chartData, setChartData] = useState([]);

  const formatCurrency = (value) =>
    `Rs. ${Math.round(value).toLocaleString("en-IN")}`;

  const calculateSimpleInterest = () => {
    const principalAmount = Number(principal);
    const annualRate = Number(rate);
    const years = Number(time);

    if (principalAmount <= 0 || annualRate < 0 || years <= 0) {
      setInterest(null);
      setTotalAmount(null);
      setChartData([]);
      return;
    }

    const simpleInterest = (principalAmount * annualRate * years) / 100;
    const finalAmount = principalAmount + simpleInterest;
    const totalYears = Math.ceil(years);

    const data = [];
    for (let year = 0; year <= totalYears; year++) {
      const elapsedYears = Math.min(year, years);
      const accruedInterest =
        (principalAmount * annualRate * elapsedYears) / 100;

      data.push({
        year: `Year ${year}`,
        Principal: Math.round(principalAmount),
        Amount: Math.round(principalAmount + accruedInterest),
      });
    }

    setInterest(simpleInterest);
    setTotalAmount(finalAmount);
    setChartData(data);
  };

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-gray-100 dark:bg-[#121212] py-32 px-4 lg:px-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Simple Interest Calculator
          </h1>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Calculate simple interest and total repayment or investment value
            from principal, annual rate, and time period.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="bg-white dark:bg-black p-6 rounded-2xl shadow-xl">
            <h3 className="text-gray-900 dark:text-white font-semibold mb-4 text-center">
              Amount Growth Over Time
            </h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <LineChart
                  data={chartData}
                  margin={{ top: 20, right: 40, left: 20, bottom: 40 }}
                >
                  <CartesianGrid
                    strokeDasharray="4 4"
                    stroke="#bdbdbd"
                    strokeOpacity={0.3}
                  />
                  <XAxis
                    dataKey="year"
                    label={{
                      value: "Years",
                      position: "insideBottom",
                      offset: -10,
                    }}
                  />
                  <YAxis
                    label={{
                      value: "Amount (Rs.)",
                      angle: -90,
                      position: "insideLeft",
                      offset: 0,
                    }}
                    tickFormatter={(value) =>
                      value >= 100000
                        ? `${(value / 100000).toFixed(1)}L`
                        : value.toLocaleString()
                    }
                  />
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    labelFormatter={(label) => label}
                  />
                  <Line
                    type="monotone"
                    dataKey="Amount"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    dot
                  />
                  <Line
                    type="monotone"
                    dataKey="Principal"
                    stroke="#10B981"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center mt-20">
                Enter values and click calculate to see the chart.
              </p>
            )}
          </div>

          <div className="bg-white dark:bg-black rounded-2xl p-8 shadow-xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-1">
                  Principal Amount (Rs.)
                </label>
                <input
                  type="number"
                  min="0"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-[#121212] text-gray-900 dark:text-white"
                  placeholder="50000"
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-1">
                  Interest Rate (% p.a.)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-[#121212] text-gray-900 dark:text-white"
                  placeholder="8"
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-1">
                  Time Period (Years)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-[#121212] text-gray-900 dark:text-white"
                  placeholder="3"
                />
              </div>
            </div>

            <button
              onClick={calculateSimpleInterest}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Calculate
            </button>

            {totalAmount && (
              <div className="text-center mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-400 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-lg space-y-2">
                <p className="text-gray-900 dark:text-white font-semibold text-lg">
                  Total Amount: {formatCurrency(totalAmount)}
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  Principal Amount: {formatCurrency(Number(principal))}
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  Interest Earned: {formatCurrency(interest)}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
