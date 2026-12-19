import { useState, useMemo } from 'react'
import { Calculator, FileText, Download, ChevronDown, ChevronUp } from 'lucide-react'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import business from '../config/business'
import {
  INDIAN_STATES,
  calculateStampDuty,
  calculateEmi,
  generateAmortizationSchedule,
  formatINR,
  formatNumberIN,
  loadImage,
} from '../utils/emi'

const inputCls =
  'w-full px-3.5 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition outline-none text-ink bg-white text-sm'

export default function EMICalculatorPage() {
  const [formData, setFormData] = useState({
    loanAmount: '',
    interestRate: '',
    tenureYears: '',
    state: '',
    processingFee: '',
    cashback: '',
    subsidyAmount: '',
    subsidyMonth: '',
  })

  const [reportMeta, setReportMeta] = useState({
    customerName: '',
    epcName: '',
    rmName: '',
    phoneNumber: '',
  })

  const [showAllMonths, setShowAllMonths] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleReportChange = (e) => {
    const { name, value } = e.target
    setReportMeta((prev) => ({ ...prev, [name]: value }))
  }

  const { schedule, summaryData } = useMemo(() => {
    const principal = Number(formData.loanAmount) || 0
    const rate = Number(formData.interestRate) || 0
    const tenureMonths = Math.round((Number(formData.tenureYears) || 0) * 12) || 12
    const subsidyAmount = Math.min(Number(formData.subsidyAmount) || 0, principal)
    const subsidyMonth = Number(formData.subsidyMonth) || 0

    const emi = calculateEmi(principal, rate, tenureMonths)
    const { schedule: rows, totalInterest } = generateAmortizationSchedule(
      principal,
      rate,
      tenureMonths,
      emi,
      subsidyAmount,
      subsidyMonth
    )

    const pf = Number(formData.processingFee) || 0
    const gstOnPf = Math.round(pf * 0.18)
    const stampDuty = calculateStampDuty(formData.state, principal)
    const flatRate =
      principal > 0 && tenureMonths > 0
        ? (((totalInterest / principal) * 100) / (tenureMonths / 12)).toFixed(2)
        : '0'

    return {
      schedule: rows,
      summaryData: {
        emi,
        processingFeeAmount: pf,
        gstOnPf,
        stampDuty,
        totalBeforeLa: pf + gstOnPf + stampDuty,
        totalInterestPaid: totalInterest,
        flatRate,
      },
    }
  }, [formData])

  const tenureMonthsDisplay = formData.tenureYears
    ? Math.round(Number(formData.tenureYears) * 12)
    : 0
  const visibleSchedule = showAllMonths ? schedule : schedule.slice(0, 12)

  const handleDownloadPdf = async () => {
    setDownloading(true)
    try {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.width
      const logoImg = await loadImage('/images/logo.jpeg')
      const formatPdfInr = (val) => `INR ${formatNumberIN(val)}`

      let textX = 14
      if (logoImg) {
        const logoH = (logoImg.naturalHeight * 20) / logoImg.naturalWidth || 20
        doc.addImage(logoImg, 'JPEG', 14, 12, 20, logoH)
        textX = 40
      }

      doc.setFontSize(12)
      doc.setFont(undefined, 'bold')
      doc.setTextColor(7, 27, 80)
      doc.text(business.name, textX, 16)

      doc.setFontSize(20)
      doc.setTextColor(7, 86, 199)
      doc.text('EMI Calculator Report', textX, 24)

      doc.setFontSize(10)
      doc.setFont(undefined, 'normal')
      doc.setTextColor(100, 100, 100)
      doc.text('Detailed Loan Repayment Schedule & Analysis', textX, 30)

      doc.setDrawColor(220, 224, 232)
      doc.setLineWidth(0.5)
      doc.line(14, 37, pageWidth - 14, 37)

      doc.setFontSize(13)
      doc.setFont(undefined, 'bold')
      doc.setTextColor(7, 86, 199)
      doc.text('Contact Details', 14, 47)

      autoTable(doc, {
        startY: 51,
        theme: 'plain',
        body: [
          ['Customer Name', reportMeta.customerName || 'N/A'],
          ['EPC Name', reportMeta.epcName || 'N/A'],
          ['RM Name', reportMeta.rmName || 'N/A'],
          ['Phone Number', reportMeta.phoneNumber || 'N/A'],
        ],
        styles: { fontSize: 10, cellPadding: 3 },
        columnStyles: {
          0: { fontStyle: 'bold', cellWidth: 60, textColor: [90, 95, 110] },
          1: { cellWidth: 'auto', textColor: [20, 25, 40] },
        },
        alternateRowStyles: { fillColor: [245, 248, 255] },
      })

      let nextY = doc.lastAutoTable.finalY + 12
      doc.setFontSize(13)
      doc.setFont(undefined, 'bold')
      doc.setTextColor(7, 86, 199)
      doc.text('Loan Details', 14, nextY)

      const years = Number(formData.tenureYears) || 1
      const months = Math.round(years * 12) || 12

      autoTable(doc, {
        startY: nextY + 4,
        theme: 'plain',
        body: [
          ['Loan Amount', formatPdfInr(formData.loanAmount)],
          ['Interest Rate', `${formData.interestRate || 0}% per annum`],
          ['Loan Tenure', `${months} months (${years} years)`],
          ['State', formData.state || 'N/A'],
          ['Interest Cashback', `${formData.cashback || 0}%`],
        ],
        styles: { fontSize: 10, cellPadding: 3 },
        columnStyles: {
          0: { fontStyle: 'bold', cellWidth: 60, textColor: [90, 95, 110] },
          1: { cellWidth: 'auto', textColor: [20, 25, 40] },
        },
        alternateRowStyles: { fillColor: [245, 248, 255] },
      })

      nextY = doc.lastAutoTable.finalY + 12
      doc.setFontSize(13)
      doc.setFont(undefined, 'bold')
      doc.setTextColor(7, 86, 199)
      doc.text('Loan Summary', 14, nextY)

      autoTable(doc, {
        startY: nextY + 4,
        theme: 'plain',
        body: [
          ['Monthly EMI', formatPdfInr(summaryData.emi)],
          ['Processing Fee', formatPdfInr(summaryData.processingFeeAmount)],
          ['GST on Processing Fee (18%)', formatPdfInr(summaryData.gstOnPf)],
          ['Stamp Duty', formatPdfInr(summaryData.stampDuty)],
          ['Total to be paid before LA', formatPdfInr(summaryData.totalBeforeLa)],
          ['Total Interest Paid', formatPdfInr(summaryData.totalInterestPaid)],
          ['Flat Rate', `${summaryData.flatRate}%`],
        ],
        styles: { fontSize: 10, cellPadding: 4 },
        columnStyles: {
          0: { fontStyle: 'bold', cellWidth: 80, textColor: [90, 95, 110] },
          1: { cellWidth: 'auto', halign: 'right', textColor: [20, 25, 40] },
        },
        didParseCell(data) {
          if (data.row.index >= 4) {
            data.cell.styles.fillColor = [239, 246, 255]
            data.cell.styles.textColor = [7, 86, 199]
            data.cell.styles.fontStyle = 'bold'
          } else if (data.row.index % 2 === 1) {
            data.cell.styles.fillColor = [248, 250, 252]
          }
        },
      })

      if (schedule.length > 0) {
        doc.addPage()
        doc.setFontSize(14)
        doc.setFont(undefined, 'bold')
        doc.setTextColor(7, 86, 199)
        doc.text('Monthly Repayment Schedule', 14, 20)

        autoTable(doc, {
          startY: 25,
          head: [['Month', 'EMI (INR)', 'Principal (INR)', 'Interest (INR)', 'Balance (INR)']],
          body: schedule.map((row) => [
            row.subsidyApplied > 0
              ? `${row.month} (Subsidy: ${formatNumberIN(row.subsidyApplied)})`
              : row.month,
            formatNumberIN(row.emi),
            formatNumberIN(row.principal),
            formatNumberIN(row.interest),
            formatNumberIN(row.balance),
          ]),
          headStyles: { fillColor: [7, 27, 80], textColor: [255, 255, 255], fontStyle: 'bold' },
          styles: { fontSize: 9, cellPadding: 3 },
          columnStyles: {
            1: { halign: 'right' },
            2: { halign: 'right' },
            3: { halign: 'right' },
            4: { halign: 'right' },
          },
          alternateRowStyles: { fillColor: [248, 250, 252] },
        })
      }

      const rawName = (reportMeta.customerName || '').trim()
      const safeName = rawName.replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '')
      doc.save(`FINO_CAPITAL_EMI_Report_${safeName || formData.loanAmount || 'Loan'}.pdf`)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section className="bg-surface min-h-screen pt-28 pb-16 md:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Financial Planning Tool
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-primary-dark mb-3">
            EMI Calculator
          </h1>
          <p className="text-ink/70 text-sm sm:text-base">
            Plan your loan with our detailed calculator. Include state-specific stamp duty,
            processing charges, subsidies, and download a comprehensive repayment report.
          </p>
        </div>

        <div className="space-y-8">
          {/* ───── LOAN DETAILS FORM ───── */}
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-primary-dark">Loan Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Loan Amount (₹) <span className="text-brand-red">*</span>
                </label>
                <input
                  type="number"
                  name="loanAmount"
                  value={formData.loanAmount}
                  onChange={handleInputChange}
                  className={inputCls}
                  placeholder="e.g. 500000"
                  min="0"
                />
                <p className="text-xs text-ink/55 mt-1.5">
                  Current:{' '}
                  <span className="text-primary font-semibold">
                    ₹{formatNumberIN(formData.loanAmount)}
                  </span>
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Interest Rate Reducing (% per annum) <span className="text-brand-red">*</span>
                </label>
                <input
                  type="number"
                  name="interestRate"
                  value={formData.interestRate}
                  onChange={handleInputChange}
                  className={inputCls}
                  placeholder="Enter interest rate (e.g., 7.5)"
                  step="0.01"
                  min="0"
                />
                <p className="text-xs text-ink/55 mt-1.5">Maximum 44% per annum as per RBI.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Loan Tenure (Years) <span className="text-brand-red">*</span>
                </label>
                <input
                  type="number"
                  name="tenureYears"
                  value={formData.tenureYears}
                  onChange={handleInputChange}
                  className={inputCls}
                  placeholder="Enter loan tenure (e.g., 5)"
                  step="0.5"
                  min="0"
                />
                <p className="text-xs text-ink/55 mt-1.5">
                  Equivalent to:{' '}
                  <span className="text-primary font-semibold">{tenureMonthsDisplay} months</span>
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  State <span className="text-brand-red">*</span>
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className={inputCls}
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Interest Cashback (%)
                </label>
                <input
                  type="number"
                  name="cashback"
                  value={formData.cashback}
                  onChange={handleInputChange}
                  className={inputCls}
                  placeholder="e.g. 20"
                  step="0.1"
                  min="0"
                />
                <p className="text-xs text-ink/55 mt-1.5">
                  Current:{' '}
                  <span className="text-primary font-semibold">{formData.cashback || 0}%</span>
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Processing Fee (₹)
                </label>
                <input
                  type="number"
                  name="processingFee"
                  value={formData.processingFee}
                  onChange={handleInputChange}
                  className={inputCls}
                  placeholder="Enter processing fee amount"
                  min="0"
                />
                <p className="text-xs text-ink/55 mt-1.5">Enter processing fee in rupees.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Subsidy Amount (₹) - Optional
                </label>
                <input
                  type="number"
                  name="subsidyAmount"
                  value={formData.subsidyAmount}
                  onChange={handleInputChange}
                  className={inputCls}
                  placeholder="Enter subsidy amount"
                  min="0"
                />
                <p className="text-xs text-ink/55 mt-1.5">
                  Maximum ₹{formatNumberIN(formData.loanAmount)} (loan amount).
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Subsidy Repayment Month - Optional
                </label>
                <input
                  type="number"
                  name="subsidyMonth"
                  value={formData.subsidyMonth}
                  onChange={handleInputChange}
                  className={`${inputCls} disabled:bg-gray-50 disabled:text-gray-400`}
                  placeholder="Enter month number (e.g., 10)"
                  min="1"
                  disabled={!formData.subsidyAmount || Number(formData.subsidyAmount) === 0}
                />
              </div>
            </div>
          </div>

          {/* ───── LOAN SUMMARY CARD ───── */}
          <div className="bg-primary-dark rounded-2xl shadow-lg p-6 md:p-8 text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white/10 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-brand-yellow" />
              </div>
              <h2 className="text-xl font-bold">Loan Summary</h2>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                <p className="text-white/70 text-xs sm:text-sm font-medium mb-1">
                  ₹ Equated Monthly Installment (EMI)
                </p>
                <div className="text-3xl sm:text-4xl font-extrabold text-brand-yellow">
                  {formatINR(summaryData.emi)}
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                <h3 className="font-semibold mb-4 text-base text-white">Charges Breakdown</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-white/75 border-b border-white/10 pb-3">
                    <span>Processing Fee</span>
                    <span className="font-semibold text-white">
                      {formatINR(summaryData.processingFeeAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/75 border-b border-white/10 pb-3">
                    <span>GST on Processing Fee (18%)</span>
                    <span className="font-semibold text-white">
                      {formatINR(summaryData.gstOnPf)}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/75">
                    <span>Stamp Duty</span>
                    <span className="font-semibold text-white">
                      {formatINR(summaryData.stampDuty)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <p className="text-white/70 text-xs font-medium mb-1">
                    ₹ Total to be paid before LA
                  </p>
                  <div className="text-2xl font-bold">{formatINR(summaryData.totalBeforeLa)}</div>
                </div>

                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <p className="text-white/70 text-xs font-medium mb-1">₹ Total Interest Paid</p>
                  <div className="text-2xl font-bold">
                    {formatINR(summaryData.totalInterestPaid)}
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <p className="text-white/70 text-xs font-medium mb-1">% Flat Rate</p>
                  <div className="text-2xl font-bold">{summaryData.flatRate}%</div>
                </div>
              </div>
            </div>
          </div>

          {/* ───── MONTHLY REPAYMENT SCHEDULE ───── */}
          {schedule.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-lg sm:text-xl font-bold text-primary-dark">
                  Monthly Repayment Schedule
                </h2>
                {schedule.length > 12 && (
                  <button
                    type="button"
                    onClick={() => setShowAllMonths((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-primary hover:text-primary-dark font-semibold text-sm transition cursor-pointer"
                  >
                    <span>{showAllMonths ? 'Show Less' : 'Show All Months'}</span>
                    {showAllMonths ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="text-primary-dark border-b border-gray-200 bg-surface/60 text-sm">
                      <th className="py-3 px-6 font-semibold">Month</th>
                      <th className="py-3 px-6 font-semibold text-right">EMI (₹)</th>
                      <th className="py-3 px-6 font-semibold text-right">Principal (₹)</th>
                      <th className="py-3 px-6 font-semibold text-right">Interest (₹)</th>
                      <th className="py-3 px-6 font-semibold text-right">Balance (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {visibleSchedule.map((row, idx) => (
                      <tr
                        key={row.month}
                        className={`${
                          idx % 2 === 0 ? 'bg-white' : 'bg-surface/40'
                        } border-b border-gray-100 hover:bg-surface/70 transition-colors`}
                      >
                        <td className="py-3 px-6 text-ink/80">
                          {row.month}
                          {row.subsidyApplied > 0 && (
                            <span className="block text-xs text-emerald-600 font-medium mt-0.5">
                              Subsidy: ₹{formatNumberIN(row.subsidyApplied)}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-6 text-right font-semibold text-primary-dark">
                          {formatNumberIN(row.emi)}
                        </td>
                        <td className="py-3 px-6 text-right text-ink/70">
                          {formatNumberIN(row.principal)}
                        </td>
                        <td className="py-3 px-6 text-right text-ink/70">
                          {formatNumberIN(row.interest)}
                        </td>
                        <td className="py-3 px-6 text-right font-medium text-ink/80">
                          {formatNumberIN(row.balance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {!showAllMonths && schedule.length > 12 && (
                <div className="p-4 text-center border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setShowAllMonths(true)}
                    className="text-ink/60 hover:text-primary text-sm font-medium transition cursor-pointer"
                  >
                    View remaining {schedule.length - 12} months...
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ───── DOWNLOAD REPORT CARD ───── */}
          {schedule.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 border border-gray-100">
              <div className="flex items-center gap-2.5 mb-6">
                <Download className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-primary-dark">Download Report</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-semibold text-ink/70 mb-1.5">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    name="customerName"
                    value={reportMeta.customerName}
                    onChange={handleReportChange}
                    placeholder="Enter customer name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink/70 mb-1.5">
                    EPC Name
                  </label>
                  <input
                    type="text"
                    name="epcName"
                    value={reportMeta.epcName}
                    onChange={handleReportChange}
                    placeholder="Enter EPC name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink/70 mb-1.5">
                    RM Name
                  </label>
                  <input
                    type="text"
                    name="rmName"
                    value={reportMeta.rmName}
                    onChange={handleReportChange}
                    placeholder="Enter RM name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink/70 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phoneNumber"
                    value={reportMeta.phoneNumber}
                    onChange={handleReportChange}
                    placeholder="Enter phone number"
                    className={inputCls}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="w-full cta-gradient text-white font-semibold py-3.5 px-6 rounded-full shadow-md hover:opacity-95 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Generating PDF…' : 'Download EMI Report (.pdf)'}</span>
              </button>
            </div>
          )}

          <p className="text-xs text-ink/50 text-center">
            * All figures mentioned in this calculator are indicative and subject to change based on
            the applicable lender&apos;s terms and actual date of loan disbursement.
          </p>
        </div>
      </div>
    </section>
  )
}
