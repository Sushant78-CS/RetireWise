import { useState } from "react";
import Input from "../components/Input";
import { User, Calendar, IndianRupee, Percent } from "lucide-react";
import { calculateRetirement } from "../utils/retirementCalculator";

function Home() {
  const [form, setForm] = useState({
    currentAge: "",
    retirementAge: "",
    monthlyInvestment: "",
    annualReturn: "",
    inflation: "",
    monthlyExpense: "",
  });
  const [result, setResult] = useState<{
    yearsLeft: number;
    totalInvestment: number;
    retirementCorpus: number;
    futureExpense: number;
    monthlyIncome: number;
    requiredCorpus: number;
    goalAchieved: boolean;
  } | null>(null);

  const handleChange =
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm({
        ...form,
        [field]: e.target.value,
      });
    };

  const handleCalculation = () => {
    const data = calculateRetirement({
      currentAge: Number(form.currentAge),
      retirementAge: Number(form.retirementAge),
      monthlyInvestment: Number(form.monthlyInvestment),
      annualReturn: Number(form.annualReturn),
      inflation: Number(form.inflation),
      monthlyExpense: Number(form.monthlyExpense),
    });

    setResult(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 py-12 px-4">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-bold text-slate-800">
            Retirement Calculator
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Estimate your retirement corpus and plan your financial future.
          </p>
        </div>

        {/* Main Card */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Side */}
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="mb-6 text-2xl font-semibold">Enter Your Details</h2>

            <div className="space-y-5">
              <Input
                label="Current Age"
                placeholder="25"
                value={form.currentAge}
                onChange={handleChange("currentAge")}
                icon={<User size={18} />}
              />

              <Input
                label="Retirement Age"
                placeholder="60"
                value={form.retirementAge}
                onChange={handleChange("retirementAge")}
                icon={<Calendar size={18} />}
              />

              <Input
                label="Monthly Investment"
                placeholder="5000"
                value={form.monthlyInvestment}
                onChange={handleChange("monthlyInvestment")}
                icon={<IndianRupee size={18} />}
              />

              <Input
                label="Expected Annual Return (%)"
                placeholder="12"
                value={form.annualReturn}
                onChange={handleChange("annualReturn")}
                icon={<Percent size={18} />}
              />

              <Input
                label="Inflation Rate (%)"
                placeholder="6"
                value={form.inflation}
                onChange={handleChange("inflation")}
                icon={<Percent size={18} />}
              />

              <Input
                label="Current Monthly Expense"
                placeholder="50000"
                value={form.monthlyExpense}
                onChange={handleChange("monthlyExpense")}
                icon={<IndianRupee size={18} />}
              />

              <button
                onClick={handleCalculation}
                className="mt-4 w-full rounded-xl bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
              >
                Calculate Retirement Plan
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="mb-6 text-2xl font-semibold">Retirement Summary</h2>

            <div className="space-y-5">
              <div className="rounded-xl bg-slate-100 p-5">
                <p className="text-sm text-slate-500">
                  Estimated Retirement Corpus
                </p>

                <h3 className="mt-2 text-3xl font-bold text-blue-600">
                  {result
                    ? `₹${Math.round(result.retirementCorpus).toLocaleString("en-IN")}`
                    : "₹0"}
                </h3>
              </div>

              <div className="rounded-xl bg-slate-100 p-5">
                <p className="text-sm text-slate-500">Future Monthly Expense</p>

                <h3 className="mt-2 text-3xl font-bold text-green-600">
                  {result
                    ? `₹${Math.round(result.futureExpense).toLocaleString("en-IN")}`
                    : "₹0"}
                </h3>
              </div>

              <div className="rounded-xl bg-slate-100 p-5">
                <p className="text-sm text-slate-500">Safe Monthly Income</p>

                <h3 className="mt-2 text-3xl font-bold text-purple-600">
                  {result
                    ? `₹${Math.round(result.monthlyIncome).toLocaleString("en-IN")}`
                    : "₹0"}
                </h3>
              </div>

              <div className="rounded-xl bg-slate-100 p-5">
                <p className="text-sm text-slate-500">Years Until Retirement</p>

                <h3 className="mt-2 text-3xl font-bold text-orange-500">
                  {result ? result.yearsLeft : 0} Years
                </h3>
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                <h3 className="font-semibold text-blue-700">Recommendation</h3>

                <p className="mt-2 text-slate-700">
                  {result ? (
                    result.goalAchieved ? (
                      <span className="text-green-700 font-medium">
                        ✅ Congratulations! Your current investment plan is
                        likely to meet your retirement goal.
                      </span>
                    ) : (
                      <span className="text-red-600 font-medium">
                        ⚠️ Your current investment may not be sufficient.
                        Consider increasing your monthly investment or delaying
                        retirement.
                      </span>
                    )
                  ) : (
                    <>
                      Fill in your details and click{" "}
                      <strong>Calculate Retirement Plan</strong> to view your
                      retirement estimate.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
