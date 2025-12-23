export type Extracted = {
  chiefComplaint: string | null;
  symptoms: string[];
  negativeSymptoms: string[];
  duration: string | null;
};

function stripDiacritics(s: string) {
  return s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

const SYMPTOM_KEYWORDS: Array<{ key: string; label: string }> = [
  { key: 'sot', label: 'Sốt' },
  { key: 'ho', label: 'Ho' },
  { key: 'dau hong', label: 'Đau họng' },
  { key: 'so mui', label: 'Sổ mũi' },
  { key: 'nghet mui', label: 'Nghẹt mũi' },
  { key: 'kho tho', label: 'Khó thở' },
  { key: 'dau dau', label: 'Đau đầu' },
  { key: 'chong mat', label: 'Chóng mặt' },
  { key: 'met', label: 'Mệt mỏi' },
  { key: 'dau bung', label: 'Đau bụng' },
  { key: 'tieu chay', label: 'Tiêu chảy' },
  { key: 'non', label: 'Nôn/Ói' },
  { key: 'buon non', label: 'Buồn nôn' },
  { key: 'dau nguc', label: 'Đau ngực' },
  { key: 'dau lung', label: 'Đau lưng' },
  { key: 'noi man', label: 'Nổi mẩn/Phát ban' },
  { key: 'ngua', label: 'Ngứa' },
];

function hasKeyword(norm: string, key: string) {
  const re = new RegExp(`(^|\\s|[,.;:!?])${key}(\\s|[,.;:!?]|$)`, 'i');
  return re.test(norm);
}

function hasNegationNear(norm: string, key: string) {
  const patterns = [
    `khong\\s+${key}`,
    `khong\\s+bi\\s+${key}`,
    `khong\\s+co\\s+${key}`,
    `chua\\s+${key}`,
    `khong\\s+thay\\s+${key}`,
  ];
  return patterns.some((p) => new RegExp(p, 'i').test(norm));
}

function extractDuration(raw: string) {
  const norm = stripDiacritics(raw);
  const m = norm.match(/(\d{1,2})\s*(ngay|gio|tuan|thang|nam)\b/i);
  if (m) {
    const unitMap: Record<string, string> = {
      ngay: 'ngày',
      gio: 'giờ',
      tuan: 'tuần',
      thang: 'tháng',
      nam: 'năm',
    };
    return `${m[1]} ${unitMap[m[2].toLowerCase()] ?? m[2]}`;
  }
  if (norm.includes('hom nay')) return 'Hôm nay';
  if (norm.includes('hom qua')) return 'Từ hôm qua';
  if (norm.includes('vai ngay')) return 'Vài ngày';
  return null;
}

export function extractSymptomsVi(transcript: string): Extracted {
  const norm = stripDiacritics(transcript);

  const symptoms: string[] = [];
  const negativeSymptoms: string[] = [];

  for (const s of SYMPTOM_KEYWORDS) {
    const present = hasKeyword(norm, s.key);
    if (!present) continue;

    const neg = hasNegationNear(norm, s.key);
    if (neg) negativeSymptoms.push(s.label);
    else symptoms.push(s.label);
  }

  const chiefComplaint =
    symptoms[0] ??
    (transcript.trim().length ? transcript.trim().split(/[.?!\n]/)[0].slice(0, 120) : null);

  const duration = extractDuration(transcript);

  return {
    chiefComplaint: chiefComplaint ?? null,
    symptoms: Array.from(new Set(symptoms)),
    negativeSymptoms: Array.from(new Set(negativeSymptoms)),
    duration,
  };
}
