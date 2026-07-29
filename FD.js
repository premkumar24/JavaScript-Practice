function calculateFDValueFromMaturity({
    maturityAmount,
    interestRate,
    startDate,
    maturityDate,
    targetDate
}) {
    const MS_PER_DAY = 1000 * 60 * 60 * 24;

    const start = new Date(startDate);
    const maturity = new Date(maturityDate);
    const target = new Date(targetDate);

    const totalDays = (maturity - start) / MS_PER_DAY;
    const elapsedDays = (target - start) / MS_PER_DAY;

    const rate = interestRate / 100;

    // Step 1: Calculate principal from maturity amount
    const principal = maturityAmount / (1 + rate * (totalDays / 365));

    // Step 2: Calculate amount till target date
    const interest = principal * rate * (elapsedDays / 365);
    const amountTillDate = principal + interest;

    return {
        days: Math.round(elapsedDays),
        principal: principal.toFixed(2),
        interest: interest.toFixed(2),
        totalAmount: amountTillDate.toFixed(2)
    };
}


const kmuMay = calculateFDValueFromMaturity({
    maturityAmount: 162000,
    interestRate: 8,
    startDate: '2025-05-03',
    maturityDate: '2026-05-03',
    targetDate: '2025-12-29'
});

const JayaOct1 = calculateFDValueFromMaturity({
    maturityAmount: 183293,
    interestRate: 12,
    startDate: '2025-10-21',
    maturityDate: '2026-10-21',
    targetDate: '2025-12-29'
});

const kmuJuly = calculateFDValueFromMaturity({
    maturityAmount: 268330,
    interestRate: 8,
    startDate: '2025-07-12',
    maturityDate: '2026-07-12',
    targetDate: '2025-12-29'
});

const JayaNov = calculateFDValueFromMaturity({
    maturityAmount: 285152,
    interestRate: 12,
    startDate: '2025-11-06',
    maturityDate: '2026-11-06',
    targetDate: '2025-12-29'
});

const JayaSept = calculateFDValueFromMaturity({
    maturityAmount: 126677,
    interestRate: 12,
    startDate: '2025-09-02',
    maturityDate: '2026-09-02',
    targetDate: '2025-12-29'
});


const kmuMarch = calculateFDValueFromMaturity({
    maturityAmount: 108000,
    interestRate: 8,
    startDate: '2025-03-21',
    maturityDate: '2026-03-21',
    targetDate: '2025-12-29'
});

const JayaAug = calculateFDValueFromMaturity({
    maturityAmount: 112551,
    interestRate: 12.5,
    startDate: '2025-08-08',
    maturityDate: '2026-08-08',
    targetDate: '2025-12-29'
});

const kmuAug = calculateFDValueFromMaturity({
    maturityAmount: 108000,
    interestRate: 8,
    startDate: '2025-08-31',
    maturityDate: '2026-08-31',
    targetDate: '2025-12-29'
});

const JayaOct2 = calculateFDValueFromMaturity({
    maturityAmount: 112551,
    interestRate: 12.5,
    startDate: '2025-10-21',
    maturityDate: '2026-10-21',
    targetDate: '2025-12-29'
});

console.log(
    parseInt(kmuMay.totalAmount) +
    parseInt(kmuJuly.totalAmount) +
    parseInt(JayaOct1.totalAmount) +
    parseInt(JayaNov.totalAmount) +
    parseInt(JayaSept.totalAmount) +
    parseInt(kmuMarch.totalAmount) +
    parseInt(JayaAug.totalAmount) +
    parseInt(kmuAug.totalAmount) +
    parseInt(JayaOct2.totalAmount) +
    100000 + 35000 + 20000
);
