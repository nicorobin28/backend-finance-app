// Triangular membership function (untuk nilai tengah)
const triangular = (x, a, b, c) => {
  if (x <= a || x >= c) return 0;
  if (x === b) return 1;
  if (x > a && x < b) return (x - a) / (b - a);
  return (c - x) / (c - b);
};

// Left Shoulder (untuk nilai minimum/kecil)
const leftShoulder = (x, a, b) => {
  if (x <= a) return 1;
  if (x >= b) return 0;
  return (b - x) / (b - a);
};

// Right Shoulder (untuk nilai maksimum/besar)
const rightShoulder = (x, a, b) => {
  if (x <= a) return 0;
  if (x >= b) return 1;
  return (x - a) / (b - a);
};

/**
 
Fuzzifikasi Rasio Tabungan
Rasio tabungan = (income - expense) / income
Range: 0 - 1 (0% - 100%)

 **/
const fuzzifySaving = (ratio) => {
  // Pastikan ratio dalam range 0-1
  const normalizedRatio = Math.max(0, Math.min(1, ratio));
  
  return {
    rendah: leftShoulder(normalizedRatio, 0, 0.2),      // 0% - 20%
    sedang: triangular(normalizedRatio, 0.15, 0.35, 0.55), // 15% - 55%
    tinggi: rightShoulder(normalizedRatio, 0.5, 0.7)    // 50% - 70%+
  };
};

/**
 Fuzzifikasi Rasio Pengeluaran
 Rasio pengeluaran = expense / income
 Range: 0 - 1+ (0% - 100%+)
 */
const fuzzifyExpense = (ratio) => {
  // Batasi maksimal 1.5 untuk perhitungan (150% dari income)
  const normalizedRatio = Math.max(0, Math.min(1.5, ratio));
  
  return {
    rendah: leftShoulder(normalizedRatio, 0.3, 0.5),    // 0% - 50%
    sedang: triangular(normalizedRatio, 0.45, 0.7, 0.95), // 45% - 95%
    tinggi: rightShoulder(normalizedRatio, 0.9, 1.1)    // 90% - 110%+
  };
};

/**
 Rule Base Inferensi Fuzzy
 Aturan:
 1. IF saving TINGGI AND expense RENDAH → SEHAT
 2. IF saving TINGGI AND expense SEDANG → SEHAT
 3. IF saving SEDANG AND expense RENDAH → SEHAT
 4. IF saving SEDANG AND expense SEDANG → CUKUP
 5. IF saving SEDANG AND expense TINGGI → CUKUP
 6. IF saving RENDAH AND expense RENDAH → CUKUP
 7. IF saving RENDAH AND expense SEDANG → BURUK
 8. IF saving RENDAH AND expense TINGGI → BURUK
 9. IF saving TINGGI AND expense TINGGI → CUKUP
 **/
const inference = (saving, expense) => {
  const rules = {
    sehat: Math.max(
      Math.min(saving.tinggi, expense.rendah),   // Rule 1
      Math.min(saving.tinggi, expense.sedang),   // Rule 2
      Math.min(saving.sedang, expense.rendah)    // Rule 3
    ),
    cukup: Math.max(
      Math.min(saving.sedang, expense.sedang),   // Rule 4
      Math.min(saving.sedang, expense.tinggi),   // Rule 5
      Math.min(saving.rendah, expense.rendah),   // Rule 6
      Math.min(saving.tinggi, expense.tinggi)    // Rule 9
    ),
    buruk: Math.max(
      Math.min(saving.rendah, expense.sedang),   // Rule 7
      Math.min(saving.rendah, expense.tinggi)    // Rule 8
    )
  };

  return rules;
};

/**
 Defuzzifikasi menggunakan metode Center of Gravity (CoG)
 */

const defuzzify = (fuzzyOutput) => {
  // Nilai crisp untuk setiap kategori (skala 0-100)
  const crispValues = {
    buruk: 25,   // Skor 25
    cukup: 55,   // Skor 55
    sehat: 85    // Skor 85
  };

  let numerator = 0;    // Pembilang (atas)
  let denominator = 0;  // Penyebut (bawah)

  for (const category in fuzzyOutput) {
    const membershipValue = fuzzyOutput[category];
    const crispValue = crispValues[category];
    
    numerator += membershipValue * crispValue;
    denominator += membershipValue;
  }

  // Jika denominator 0, berarti tidak ada rule yang aktif
  if (denominator === 0) return 0;

  return numerator / denominator;
};

/**
 Interpretasi skor akhir menjadi status 
**/
const interpretScore = (score) => {
  if (score < 40) return "Buruk";
  if (score < 70) return "Cukup";
  return "Sehat";
};

export {
  triangular,
  leftShoulder,
  rightShoulder,
  fuzzifySaving,
  fuzzifyExpense,
  inference,
  defuzzify,
  interpretScore
};
