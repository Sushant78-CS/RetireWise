interface CalculateRetirement {
  currentAge: number;
  retirementAge: number;
  monthlyInvestment: number;
  annualReturn: number;
  inflation: number;
  monthlyExpense: number;
}

export function calculateRetirement({
  currentAge,
  retirementAge,
  monthlyInvestment,
  annualReturn,
  inflation,
  monthlyExpense,
}: CalculateRetirement) {
  const yearsLeft = retirementAge - currentAge;

  const totalInvestment = monthlyInvestment * 12 * yearsLeft;

  const monthlyRate = annualReturn / 100 / 12;

  const months = yearsLeft * 12;

  const retirementCorpus =
    monthlyInvestment *
    (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate));

  const futureExpense =
    monthlyExpense * Math.pow(1 + inflation / 100, yearsLeft);

  const monthlyIncome = (retirementCorpus * 0.04) / 12;

  const requiredCorpus = futureExpense * 12 * 25;

  return {
    yearsLeft,
    totalInvestment,
    retirementCorpus,
    futureExpense,
    monthlyIncome,
    requiredCorpus,
    goalAchieved: retirementCorpus >= requiredCorpus,
  };
}
