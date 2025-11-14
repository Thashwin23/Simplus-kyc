const getButtonText = (category) => {
  switch (category) {
    case "asset":
      return "Save Asset";
    case "liability":
      return "Save Liability";
    case "monthly income":
      return "Save Income";
    case "monthly expense":
      return "Save Expense";
    default:
      return "Save Record";
  }
};

export default getButtonText;
