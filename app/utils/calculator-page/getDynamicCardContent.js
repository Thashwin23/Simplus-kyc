import formatCurrency from "./formatCurrency";
const getDynamicCardContent = (profileData, urlQueryType) => {
  console.log(profileData, "profile dtaaaa");

  if (!profileData) {
    return {
      label: "Your Networth",
      value: 0,
      description: "Total  current Assets - Total current Liabilities",
      // formulaValues: `${profileData?.totalAssets}-${profileData?.totalLiabilities}`,
      type: "currency",
      status: null,
      actionText: null,
    };
  }

  const val = (key) => Number(profileData[key] || 0);
  const formatDiff = (val) => formatCurrency(Math.abs(val));

  // Helper to determine status for Savings/Investment ratios
  // Logic based on your screenshot:
  // < 25% : Fail (Danger)
  // 25% - 35% : Good
  // 36% - 50% : Excellent
  // > 50% : Outstanding
  const getRatioStatus = (ratio) => {
    if (ratio < 25) return { label: "Danger zone", color: "#FF3B30" }; // Red
    if (ratio >= 25 && ratio <= 35) return { label: "Good", color: "#5856D6" }; // Green
    if (ratio > 35 && ratio <= 50)
      return { label: "Excellent", color: "#007AFF" }; // Blue
    if (ratio > 50) return { label: "Outstanding", color: "#34C759" }; // Purple/Indigo
    return null;
  };

  switch (urlQueryType) {
    case "net-worth":
      const netWorth = val("netWorth");
      const isNwDanger = netWorth <= 0;
      return {
        label: "Your Networth",
        value: netWorth,
        description: "Total current Assets - Total current Liabilities",
        formulaValues: `${profileData?.totalAssets} - ${profileData?.totalLiabilities}`,
        type: "currency",
        status: isNwDanger ? { label: "Danger zone", color: "#FF3B30" } : null,
        actionText: isNwDanger
          ? `Either increase your Current Assets AT LEAST by ${formatDiff(
              netWorth
            )} or decrease your Current Liabilities AT LEAST by ${formatDiff(
              netWorth
            )} to enter Safe Zone`
          : null,
      };

    case "monthly-cash-flow":
      const cashFlow = val("monthlyCashFlow");
      const isCfDanger = cashFlow <= 0;
      return {
        label: "Monthly Cash Flow",
        value: cashFlow,
        description:
          "Total Monthly Income - Total Monthly Expenses - Monthly Investment Outflow",
        formulaValues: `${profileData?.totalMonthlyIncome} - ${profileData?.totalMonthlyExpenses} - ${profileData?.totalMonthlyInvestment}`,
        type: "currency",
        status: isCfDanger ? { label: "Danger zone", color: "#FF3B30" } : null,
        actionText: isCfDanger
          ? `Either increase your Monthly Income AT LEAST by ${formatDiff(
              cashFlow
            )} or decrease your Monthly Expenses AT LEAST by ${formatDiff(
              cashFlow
            )} amount to be in Safe Zone`
          : null,
      };

    case "monthly-expense-ratio":
      const expRatio = val("monthlyExpenseRatio");
      const isExpDanger = expRatio > 50;
      // Target: 50% of Income
      const targetExp = val("totalMonthlyIncome") * 0.5;
      const expDiff = val("totalMonthlyExpenses") - targetExp;
      const targetIncExp = val("totalMonthlyExpenses") / 0.5;
      const incDiffExp = targetIncExp - val("totalMonthlyIncome");

      return {
        label: "Monthly Expense Ratio",
        value: expRatio,
        description: "Total Monthly Expenses / Total Monthly Net Income * 100",
        formulaValues: `${profileData?.totalMonthlyExpenses} / ${profileData?.totalMonthlyIncome} * 100`,
        type: "ratio",
        status: isExpDanger ? { label: "Danger zone", color: "#FF3B30" } : null,
        actionText: isExpDanger
          ? `Either increase your Monthly Income AT LEAST by ${formatCurrency(
              incDiffExp
            )} per month or decrease your Monthly Expenses AT LEAST by ${formatCurrency(
              expDiff
            )} per month to be in Safe Zone`
          : null,
      };

    case "monthly-emi-ratio":
      const emiRatio = val("monthlyLoansEMIRatio");
      const isEmiDanger = emiRatio > 25;
      // Target: 25% of Income
      const targetEmi = val("totalMonthlyIncome") * 0.25;
      const emiDiff = val("totalMonthlyEMI") - targetEmi;
      const targetIncEmi = val("totalMonthlyEMI") / 0.25;
      const incDiffEmi = targetIncEmi - val("totalMonthlyIncome");

      return {
        label: "Monthly Loans EMI Ratio",
        value: emiRatio,
        description: "Total Loans Monthly EMI / Total Monthly Net Income * 100",
        formulaValues: `${profileData?.totalMonthlyEMI} / ${profileData?.totalMonthlyIncome} * 100`,
        type: "ratio",
        status: isEmiDanger ? { label: "Danger zone", color: "#FF3B30" } : null,
        actionText: isEmiDanger
          ? `Either increase your Monthly Income AT LEAST by ${formatCurrency(
              incDiffEmi
            )} or decrease your EMIs AT LEAST by ${formatCurrency(
              emiDiff
            )} to be in Safe Zone`
          : null,
      };

    // [GEMINI] Updated logic for Savings Ratio
    case "monthly-savings-ratio":
      const savRatio = val("monthlySavingsRatio");
      const savStatus = getRatioStatus(savRatio);

      // Calc logic for Danger state (< 25%)
      const targetSav = val("totalMonthlyIncome") * 0.25;
      const savDiff = targetSav - val("totalMonthlySavings");

      return {
        label: "Monthly Savings Ratio",
        value: savRatio,
        description: "Total Monthly Savings / Total Monthly Net Income * 100",
        formulaValues: `${profileData?.totalMonthlySavings} / ${profileData?.totalMonthlyIncome} * 100`,
        type: "ratio",
        status: savStatus,
        // Only show action text if status is Danger
        actionText:
          savStatus?.label === "Danger zone"
            ? `Either Increase your Monthly Savings AT LEAST by ${formatCurrency(
                savDiff
              )} or decrease your Monthly Expenses AT LEAST by ${formatCurrency(
                savDiff
              )} to enter into Safe Zone`
            : null,
      };

    // [GEMINI] Updated logic for Investment Ratio
    case "monthly-investment-ratio":
      const invRatio = val("monthlyInvestmentRatio");
      const invStatus = getRatioStatus(invRatio);

      // Calc logic for Danger state (< 25%)
      const targetInv = val("totalMonthlyIncome") * 0.25;
      const invDiff = targetInv - val("totalMonthlyInvestment");

      return {
        label: "Monthly Investment Ratio",
        value: invRatio,
        description:
          "Total Monthly Investments / Total Monthly Net Income * 100",
        formulaValues: `${profileData?.totalMonthlyInvestment} / ${profileData?.totalMonthlyIncome} * 100`,
        type: "ratio",
        status: invStatus,
        // Only show action text if status is Danger
        actionText:
          invStatus?.label === "Danger zone"
            ? `Increase your Monthly Investment AT LEAST by ${formatCurrency(
                invDiff
              )} to enter into Safe Zone`
            : null,
      };

    case "asset":
    case "liability":
    case "monthly income":
    case "monthly expense":
    default:
      const defNetWorth = val("netWorth");
      const defIsDanger = defNetWorth <= 0;
      return {
        label: "Your Networth",
        value: defNetWorth,
        description: "Total current Assets - Total current Liabilities",
        formulaValues: `${profileData?.totalAssets} - ${profileData?.totalLiabilities}`,
        type: "currency",
        status: defIsDanger ? { label: "Danger zone", color: "#FF3B30" } : null,
        actionText: defIsDanger
          ? `Either increase your Current Assets AT LEAST by ${formatDiff(
              defNetWorth
            )} or decrease your Current current Liabilities AT LEAST by ${formatDiff(
              defNetWorth
            )} to enter Safe Zone`
          : null,
      };
  }
};

export { getDynamicCardContent };
