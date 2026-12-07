export function validateInput(formData) {
    const { principal, interest, tenure, tenureType } = formData;
    const errors = {};

    const p = Number(principal);
    const r = Number(interest);
    const t = Number(tenure);

    const months = tenureType === 'years' ? t * 12 : t;

    // Principal validation
    if (
        principal.trim() === '' ||
        !Number.isFinite(p) ||
        p < 10000 ||
        p > 5000000
    ) {
        errors.principal = 'Loan amount must be between ₹10,000 and ₹50,00,000.';
    }

    // Interest validation
    if (
        interest.trim() === '' ||
        !Number.isFinite(r) ||
        r < 4 ||
        r > 40
    ) {
        errors.interest = 'Interest rate must be between 4% and 40%.';
    }

    // Tenure validation
    if (
        tenure.trim() === '' ||
        !Number.isInteger(t) ||
        months < 1 ||
        months > 360
    ) {
        errors.tenure = 'Tenure must be between 1 month and 30 years.';
    }

    if (!['months', 'years'].includes(tenureType)) {
        errors.tenure = 'Invalid tenure type.';
    }

    return errors;
}

export function calculateEMI(formData) {
  const errors = validateInput(formData);

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const principal = Number(formData.principal);
  const monthlyRate = Number(formData.interest) / 1200;

  const months =
    formData.tenureType === "years"
      ? Number(formData.tenure) * 12
      : Number(formData.tenure);

  let emi;

  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    emi = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
  }

  const totalRepayment = emi * months;
  const totalInterest = Math.max(0, totalRepayment - principal);

  return {
    errors: {},
    result: {
      principal,
      emi,
      months,
      totalInterest,
      totalRepayment,
    },
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
