import { useState, useMemo } from 'react'
import { FileCheck2, FileText, Users, Download, Info } from 'lucide-react'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import business from '../config/business'
import { calculateEmi, formatNumberIN, loadImage } from '../utils/emi'

const facilityOptions = [
  'Personal Loan',
  'Woman Loan',
  'Business Loan',
  'Home Loan',
  'Vehicle Loan',
  'Gold Loan',
  'Agricultural Loan',
  'Mortgage Loan',
  'Education Loan',
  'Take Over Loan',
  'Project Loan',
]

const baseFieldCls =
  'px-3.5 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition outline-none text-ink bg-white text-sm'
const inputCls = `w-full ${baseFieldCls}`

export default function SanctionLetterPage() {
  const [formData, setFormData] = useState({
    applicantTitle: 'Mr.',
    applicantName: '',
    guardianTitle: 'S/o.',
    guardianName: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    contactNumber: '',
    referenceNumber: '',
    natureOfFacility: 'Personal Loan',
    loanAmount: '',
    interestRate: '',
    tenureYears: '',
    verificationCharges: '',
    repName: business.name,
    repContact: business.phone,
  })

  const [downloading, setDownloading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const tenureMonths = Math.round((Number(formData.tenureYears) || 0) * 12)
  const calculatedEmi = useMemo(
    () =>
      calculateEmi(
        Number(formData.loanAmount) || 0,
        Number(formData.interestRate) || 0,
        tenureMonths || 12
      ),
    [formData.loanAmount, formData.interestRate, tenureMonths]
  )

  const formatPdfInr = (val) => `INR ${formatNumberIN(val)}/-`

  const handleDownloadPdf = async () => {
    setDownloading(true)
    try {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.width
      const pageHeight = doc.internal.pageSize.height
      const logoImg = await loadImage('/images/logo.jpeg')

      if (logoImg) {
        const logoH = (logoImg.naturalHeight * 24) / logoImg.naturalWidth || 24
        doc.addImage(logoImg, 'JPEG', 20, 10, 24, logoH)
      }

      const centerX = 50 + (pageWidth - 20 - 50) / 2
      doc.setTextColor(7, 27, 80)
      doc.setFontSize(18)
      doc.setFont(undefined, 'bold')
      doc.text(business.name, centerX, 18, { align: 'center' })

      doc.setFontSize(9)
      doc.setFont(undefined, 'normal')
      doc.setTextColor(60, 65, 80)
      doc.text(business.address, centerX, 25, { align: 'center' })
      doc.text(`Email: ${business.email}   |   Phone: ${business.phone}`, centerX, 31, {
        align: 'center',
      })

      doc.setDrawColor(7, 86, 199)
      doc.setLineWidth(1)
      doc.line(20, 38, pageWidth - 20, 38)

      let y = 48
      const now = new Date()
      const dateStr = `Date: ${String(now.getDate()).padStart(2, '0')} ${now.toLocaleString(
        'default',
        { month: 'long' }
      )} ${now.getFullYear()}`

      doc.setTextColor(0, 0, 0)
      doc.setFontSize(11)
      doc.setFont(undefined, 'bold')
      doc.text(dateStr, pageWidth - 20, y, { align: 'right' })

      y += 14
      const fullName = `${formData.applicantTitle || ''} ${formData.applicantName || ''}`.trim()
      const guardianLine = `${formData.guardianTitle || ''} ${formData.guardianName || ''}`.trim()

      doc.setFontSize(12)
      doc.text(fullName || 'Applicant Name', 20, y)

      y += 7
      doc.setFontSize(11)
      doc.setFont(undefined, 'normal')
      if (guardianLine) {
        doc.text(guardianLine, 20, y)
        y += 6
      }
      doc.text(`Address: ${formData.address || 'N/A'}`, 20, y)
      y += 6
      doc.text(
        `${formData.city || ''}${formData.city && formData.state ? ', ' : ''}${
          formData.state || ''
        }${formData.pincode ? ` - ${formData.pincode}` : ''}`.trim() || 'N/A',
        20,
        y
      )
      y += 6
      doc.text(`Contact No: ${formData.contactNumber || 'N/A'}`, 20, y)

      y += 11
      doc.setFont(undefined, 'bold')
      doc.text(`Ref: ${formData.referenceNumber || 'N/A'}`, 20, y)
      y += 7
      doc.text('Subject: Confirmation Letter', 20, y)

      y += 10
      doc.setFont(undefined, 'normal')
      doc.text('Dear Sir/Madam,', 20, y)
      y += 8

      const writeNumberedClause = (num, text) => {
        const lines = doc.splitTextToSize(text, pageWidth - 50)
        doc.text(`${num}.`, 20, y)
        doc.text(lines, 30, y)
        y += lines.length * 5.8 + 2.5
      }

      writeNumberedClause(
        1,
        `Thank you for choosing ${business.name} as your preferred financial partner for ${
          formData.natureOfFacility || 'Personal Loan'
        }.`
      )
      writeNumberedClause(
        2,
        `We are part of ${business.name} (${business.subtitle}), committed to providing clear and reliable loan assistance.`
      )

      y += 2
      autoTable(doc, {
        startY: y,
        margin: { left: 20, right: 20 },
        theme: 'grid',
        body: [
          ['Loan Account No.', formData.referenceNumber || 'N/A'],
          ['Loan Applicant', fullName || 'N/A'],
          ['Loan Amount', formatPdfInr(formData.loanAmount)],
          ['Nature of Facility', formData.natureOfFacility || 'Personal Loan'],
          ['Rate of Interest', `@ ${formData.interestRate || '0'}%`],
          ['Loan Tenure', `${formData.tenureYears || 0} Years (${tenureMonths} Months)`],
          ['Monthly EMI', formatPdfInr(calculatedEmi)],
          ['Verification Charges', formatPdfInr(formData.verificationCharges)],
        ],
        styles: {
          fontSize: 10.5,
          cellPadding: 3,
          textColor: [0, 0, 0],
          lineColor: [0, 0, 0],
          lineWidth: 0.2,
        },
        columnStyles: {
          0: { fontStyle: 'bold', cellWidth: 65 },
          1: { fontStyle: 'bold' },
        },
      })

      y = doc.lastAutoTable.finalY + 10
      writeNumberedClause(
        3,
        `As we continue to work together, you can track your loan facility details with ${business.name} at any time.`
      )
      writeNumberedClause(
        4,
        'We request you to honour and adhere to the repayment schedule and make timely payments on the relevant due dates.'
      )
      writeNumberedClause(
        5,
        `Please quote your Loan Account Number above in all future correspondence with ${business.name} so we can assist you faster.`
      )

      doc.addPage()
      y = 22

      writeNumberedClause(
        6,
        `Our relationship is important to us, and our team at ${business.name} is always happy to assist you.`
      )
      writeNumberedClause(
        7,
        `Experience transparent and customer-first loan guidance with ${business.name}.`
      )
      writeNumberedClause(
        8,
        `${business.name} assists across Personal Loan, Woman Loan, Business Loan, Home Loan, Vehicle Loan, Gold Loan, Agricultural Loan, Mortgage Loan, and Education Loan.`
      )
      writeNumberedClause(
        9,
        'The verification amount is refundable if the proposal is declined during primary verification, subject to applicable terms.'
      )

      y += 6
      const repName = business.name
      const repPhone = business.phone
      const closingText = `Please note that all submitted documents are subject to verification prior to disbursement of the requested loan amount. For any queries or assistance, please contact ${repName} (${repPhone}), Monday to Friday from 10:00 AM to 6:00 PM.`
      const closingLines = doc.splitTextToSize(closingText, pageWidth - 40)
      doc.text(closingLines, 20, y)
      y += closingLines.length * 6 + 24

      doc.setFont(undefined, 'bold')
      doc.setFontSize(12)
      doc.text(`FOR ${business.name.toUpperCase()}`, pageWidth - 20, y, { align: 'right' })

      doc.setFont(undefined, 'normal')
      doc.setFontSize(10.5)
      const signY = pageHeight - 35
      doc.text(
        '*Signature of the Applicant ..................................................   Date: ....../....../..........',
        20,
        signY
      )

      const safeName = (formData.applicantName || 'Applicant').trim().replace(/\s+/g, '_')
      doc.save(`Sanction_Letter_${safeName}.pdf`)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section className="bg-surface min-h-screen pt-28 pb-16 md:pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
            <FileCheck2 className="w-3.5 h-3.5" />
            Document Generator
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-primary-dark mb-3">
            Sanction Letter Generator
          </h1>
          <p className="text-ink/70 text-sm sm:text-base">
            Fill in the applicant and facility details below to generate an official confirmation
            letter in PDF format.
          </p>
        </div>

        <div className="space-y-8">
          {/* ───── DETAILS FORM CARD ───── */}
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 border border-gray-100">
            {/* Applicant Details */}
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-primary-dark">Applicant Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mb-10">
              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Applicant Title &amp; Name <span className="text-brand-red">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    name="applicantTitle"
                    value={formData.applicantTitle}
                    onChange={handleInputChange}
                    className={`${baseFieldCls} w-24 shrink-0`}
                  >
                    <option value="Mr.">Mr.</option>
                    <option value="Mrs.">Mrs.</option>
                    <option value="Ms.">Ms.</option>
                  </select>
                  <input
                    type="text"
                    name="applicantName"
                    value={formData.applicantName}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                    className={`flex-1 min-w-0 ${baseFieldCls}`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Guardian Title &amp; Name <span className="text-brand-red">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    name="guardianTitle"
                    value={formData.guardianTitle}
                    onChange={handleInputChange}
                    className={`${baseFieldCls} w-24 shrink-0`}
                  >
                    <option value="S/o.">S/o.</option>
                    <option value="D/o.">D/o.</option>
                    <option value="W/o.">W/o.</option>
                  </select>
                  <input
                    type="text"
                    name="guardianName"
                    value={formData.guardianName}
                    onChange={handleInputChange}
                    placeholder="Guardian Full Name"
                    className={`flex-1 min-w-0 ${baseFieldCls}`}
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Address <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street Address / House No."
                  className={`${inputCls} mb-3`}
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="State"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    placeholder="Pincode"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Contact Number <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. +91 99818 77382"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Reference / Loan Account No. <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  name="referenceNumber"
                  value={formData.referenceNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. FC-2026-001"
                  className={inputCls}
                />
              </div>
            </div>

            {/* Loan Details */}
            <div className="flex items-center gap-3 mb-7 pt-6 border-t border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-primary-dark">Loan Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mb-10">
              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Nature of Facility <span className="text-brand-red">*</span>
                </label>
                <select
                  name="natureOfFacility"
                  value={formData.natureOfFacility}
                  onChange={handleInputChange}
                  className={inputCls}
                >
                  {facilityOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Loan Amount (₹) <span className="text-brand-red">*</span>
                </label>
                <input
                  type="number"
                  name="loanAmount"
                  value={formData.loanAmount}
                  onChange={handleInputChange}
                  min="0"
                  placeholder="e.g. 400000"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Rate of Interest (%) <span className="text-brand-red">*</span>
                </label>
                <input
                  type="number"
                  name="interestRate"
                  value={formData.interestRate}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  placeholder="e.g. 8.50"
                  className={inputCls}
                />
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
                  min="0"
                  step="0.5"
                  placeholder="e.g. 5"
                  className={inputCls}
                />
                <p className="text-xs text-ink/55 mt-1.5">
                  Equivalent to:{' '}
                  <span className="text-primary font-semibold">{tenureMonths} months</span>
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Verification Charges (₹) <span className="text-brand-red">*</span>
                </label>
                <input
                  type="number"
                  name="verificationCharges"
                  value={formData.verificationCharges}
                  onChange={handleInputChange}
                  min="0"
                  placeholder="e.g. 7500"
                  className={inputCls}
                />
              </div>

              <div className="bg-surface rounded-xl p-4 border border-primary/10 flex flex-col justify-center">
                <span className="text-xs font-semibold text-ink/60 uppercase tracking-wide">
                  Calculated Monthly EMI
                </span>
                <span className="text-2xl font-extrabold text-primary-dark mt-1">
                  {formatPdfInr(calculatedEmi)}
                </span>
              </div>
            </div>

            {/* Representative Details */}
            <div className="flex items-center gap-3 mb-7 pt-6 border-t border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-primary-dark">Representative Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Representative Name
                </label>
                <input
                  type="text"
                  name="repName"
                  value={business.name}
                  readOnly
                  aria-readonly="true"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg outline-none text-sm bg-gray-100 text-ink/70 cursor-not-allowed select-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink/80 mb-1.5">
                  Representative Contact
                </label>
                <input
                  type="text"
                  name="repContact"
                  value={business.phone}
                  readOnly
                  aria-readonly="true"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg outline-none text-sm bg-gray-100 text-ink/70 cursor-not-allowed select-all"
                />
              </div>
            </div>
          </div>

          {/* ───── GENERATE & DOWNLOAD PDF CARD ───── */}
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 border border-gray-100">
            <div className="flex items-center gap-2.5 mb-5">
              <Download className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-primary-dark">Generate Sanction Letter</h2>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="w-full cta-gradient text-white font-semibold py-3.5 px-6 rounded-full shadow-md hover:opacity-95 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>
                {downloading ? 'Generating PDF…' : 'Download Sanction Letter (.pdf)'}
              </span>
            </button>

            <div className="mt-5 bg-surface border border-primary/15 rounded-xl p-4 flex gap-3">
              <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-primary-dark">Note</h4>
                <p className="text-xs text-ink/70 mt-0.5">
                  Ensure all applicant, facility, and verification details are reviewed before
                  downloading the confirmation letter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
