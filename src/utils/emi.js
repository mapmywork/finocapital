export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

const STATE_STAMP_DUTY = {
  Karnataka: { type: 'percentage', value: 0.1, max: 1000 },
  Maharashtra: { type: 'percentage', value: 0.2, max: null },
  Delhi: { type: 'flat', value: 500 },
}

/**
 * Computes state-specific stamp duty in INR for a given loan amount.
 */
export function calculateStampDuty(state, loanAmount) {
  if (!state || loanAmount <= 0) return 0
  const rule = STATE_STAMP_DUTY[state] || { type: 'percentage', value: 0.1, max: 1000 }
  if (rule.type === 'flat') return rule.value

  let duty = (loanAmount * rule.value) / 100
  if (rule.max && duty > rule.max) duty = rule.max
  return Math.max(100, Math.round(duty))
}

/**
 * Computes monthly reducing-balance EMI (rounded to nearest rupee).
 */
export function calculateEmi(principal, annualRate, months) {
  if (principal <= 0 || months <= 0) return 0
  if (annualRate === 0) return Math.round(principal / months)

  const monthlyRate = annualRate / 12 / 100
  const factor = (1 + monthlyRate) ** months
  return Math.round((principal * monthlyRate * factor) / (factor - 1))
}

/**
 * Builds the month-by-month repayment schedule with optional prepayment subsidy.
 */
export function generateAmortizationSchedule(
  principal,
  annualRate,
  months,
  emi,
  subsidyAmount = 0,
  subsidyMonth = 0
) {
  if (principal <= 0 || months <= 0 || emi <= 0) {
    return { schedule: [], totalInterest: 0 }
  }

  const monthlyRate = annualRate / 12 / 100
  let balance = principal
  const schedule = []
  let totalInterest = 0

  for (let month = 1; month <= months && balance > 0; month += 1) {
    const interest = Math.round(balance * monthlyRate)
    let principalPart = emi - interest

    if (balance - principalPart < 0 || month === months) {
      principalPart = balance
      const finalEmi = principalPart + interest
      balance = 0
      schedule.push({
        month,
        emi: finalEmi,
        principal: principalPart,
        interest,
        balance,
        subsidyApplied: 0,
      })
      totalInterest += interest
      break
    }

    balance -= principalPart
    let subsidyApplied = 0
    if (subsidyAmount > 0 && month === subsidyMonth) {
      subsidyApplied = Math.min(balance, subsidyAmount)
      balance -= subsidyApplied
    }

    schedule.push({
      month,
      emi,
      principal: principalPart,
      interest,
      balance,
      subsidyApplied,
    })
    totalInterest += interest
  }

  return { schedule, totalInterest }
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0)
}

export function formatNumberIN(amount) {
  return new Intl.NumberFormat('en-IN').format(Math.round(amount || 0))
}

/**
 * Loads an image path into an HTMLImageElement for jsPDF embedding.
 */
export function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}
