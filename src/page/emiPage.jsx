import { useState } from "react";
import { calculateEMI, formatCurrency } from "../utils/emiCalculator";

export default function EmiPage() {
  const [formData, setFormData] = useState({
    principal: "25000",
    interest: "8",
    tenure: "12",
    tenureType: "months",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const { errors, result } = calculateEMI(formData);

  const principalPercentage = result
    ? (result.principal / result.totalRepayment) * 100
    : 0;

  const inputStyle = `
        w-full rounded-lg border border-slate-300
        bg-white px-4 py-3 text-lg text-slate-900
        outline-none transition duration-200
        focus:border-blue-500 focus:ring-2 focus:ring-blue-100
        [appearance:textfield]
        [&::-webkit-inner-spin-button]:appearance-none
        [&::-webkit-outer-spin-button]:appearance-none
        aria-[invalid=true]:border-red-500
    `;

  const labelStyle = "mb-2 block text-sm font-semibold text-slate-700";

  const helperStyle = "mt-2 text-sm text-slate-500";

  const errorStyle = "mt-2 text-sm text-red-600";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 shadow-lg md:grid-cols-2">
        {/* Input Section */}
        <section className="bg-white p-6 sm:p-10">
          <h1 className="mb-8 text-3xl font-bold tracking-tight text-slate-900">
            Loan EMI Calculator
          </h1>

          <form
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >
            {/* Principal Amount */}
            <div>
              <label htmlFor="principal" className={labelStyle}>
                Loan amount (₹)
              </label>

              <input
                type="number"
                id="principal"
                name="principal"
                value={formData.principal}
                onChange={handleChange}
                className={inputStyle}
                min="1"
                step="any"
                required
                aria-invalid={!!errors.principal}
              />

              <p className={helperStyle}>The principal you borrow</p>

              {errors.principal && (
                <p className={errorStyle}>{errors.principal}</p>
              )}
            </div>

            {/* Interest Rate */}
            <div>
              <label htmlFor="interest" className={labelStyle}>
                Interest rate (% per year)
              </label>

              <input
                type="number"
                id="interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className={inputStyle}
                min="0"
                max="100"
                step="0.01"
                required
                aria-invalid={!!errors.interest}
              />

              <p className={helperStyle}>Charged on the reducing balance</p>

              {errors.interest && (
                <p className={errorStyle}>{errors.interest}</p>
              )}
            </div>

            {/* Tenure */}
            <div>
              <label htmlFor="tenure" className={labelStyle}>
                Tenure
              </label>

              <div className="flex gap-3">
                <input
                  type="number"
                  id="tenure"
                  name="tenure"
                  value={formData.tenure}
                  onChange={handleChange}
                  className={`${inputStyle} min-w-0`}
                  min="1"
                  max={formData.tenureType === "years" ? 30 : 360}
                  step="1"
                  required
                  aria-invalid={!!errors.tenure}
                />

                <select
                  name="tenureType"
                  value={formData.tenureType}
                  onChange={handleChange}
                  aria-label="Tenure unit"
                  className="rounded-lg border border-slate-300 bg-slate-50 px-4 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="months">Months</option>

                  <option value="years">Years</option>
                </select>
              </div>

              <p className={helperStyle}>1 month to 30 years</p>

              {errors.tenure && <p className={errorStyle}>{errors.tenure}</p>}
            </div>
          </form>
        </section>

        {/* Result Section */}
        <section className="bg-blue-100 p-6 sm:p-10" aria-live="polite">
          {result ? (
            <>
              <p className="font-medium text-slate-600">Monthly EMI</p>

              <h2 className="mt-2 break-words text-4xl font-bold tracking-tight text-blue-700 sm:text-5xl">
                {formatCurrency(result.emi)}
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                for {result.months} months
              </p>

              {/* Principal and Interest Bar */}
              <div className="mt-10 flex h-3 overflow-hidden rounded-full bg-amber-500">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{
                    width: `${Math.min(100, principalPercentage)}%`,
                  }}
                />
              </div>

              {/* Payment Breakdown */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                {/* Principal */}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600" />

                    <p className="text-sm text-slate-600">Principal</p>
                  </div>

                  <p className="mt-2 break-words text-xl font-semibold text-slate-900">
                    {formatCurrency(result.principal)}
                  </p>
                </div>

                {/* Total Interest */}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500" />

                    <p className="text-sm text-slate-600">Total interest</p>
                  </div>

                  <p className="mt-2 break-words text-xl font-semibold text-slate-900">
                    {formatCurrency(result.totalInterest)}
                  </p>
                </div>
              </div>

              {/* Total Repayment */}
              <div className="mt-8 border-t border-blue-200 pt-6">
                <p className="text-sm font-medium text-slate-600">
                  Total repayment
                </p>

                <p className="mt-2 break-words text-2xl font-bold text-slate-900">
                  {formatCurrency(result.totalRepayment)}
                </p>
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-xl font-semibold text-slate-700">
                No estimate available
              </h2>

              <p className="text-sm text-slate-500">
                Enter valid loan details to calculate your monthly EMI.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
