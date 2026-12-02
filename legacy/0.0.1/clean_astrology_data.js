const fs = require('fs');

function decodeEntities(str) {
  return str.replace(/&#(\d+);/g, (match, dec) => String.fromCharCode(dec))
            .replace(/&quot;/g, '"')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<[^>]+>/g, '')
            .normalize('NFC')
            .trim();
}

const raw = JSON.parse(fs.readFileSync('swf_astrology_data.json', 'utf8'));
const map = new Map();

raw.forEach(item => {
  const clean = decodeEntities(item);
  if (clean.length >= 20 && !map.has(clean)) {
    map.set(clean, true);
  }
});

const articles = Array.from(map.keys());
console.log('Total unique long texts:', articles.length);

// Categorize into Stars, Palaces, Fundamentals, Methods
const categories = {
  stars: {},
  palaces: {},
  principles: [],
  general: []
};

const STAR_NAMES = [
  'TỬ VI', 'LIÊM TRINH', 'THIÊN ĐỒNG', 'VŨ KHÚC', 'THÁI DƯƠNG', 'THIÊN CƠ',
  'THIÊN PHỦ', 'THÁI ÂM', 'THAM LANG', 'CỰ MÔN', 'THIÊN TƯỚNG', 'THIÊN LƯƠNG', 'THẤT SÁT', 'PHÁ QUÂN',
  'TẢ PHÙ', 'HỮU BẬT', 'VĂN XƯƠNG', 'VĂN KHÚC', 'THIÊN KHÔI', 'THIÊN VIỆT',
  'KÌNH DƯƠNG', 'ĐÀ LA', 'HỎA TINH', 'LINH TINH', 'ĐỊA KHÔNG', 'ĐỊA KIẾP',
  'HÓA LỘC', 'HÓA QUYỀN', 'HÓA KHOA', 'HÓA KỴ', 'LỘC TỒN', 'THIÊN MÃ', 'ĐÀO HOA', 'HỒNG LOAN'
];

const PALACE_NAMES = [
  'MỆNH', 'PHỤ MẪU', 'PHÚC ĐỨC', 'ĐIỀN TRẠCH', 'QUAN LỘC', 'NÔ BỘC',
  'THIÊN DI', 'TẬT ÁCH', 'TÀI BẠCH', 'TỬ TỨC', 'PHU THÊ', 'HUYNH ĐỆ', 'THÂN'
];

STAR_NAMES.forEach(s => categories.stars[s] = []);
PALACE_NAMES.forEach(p => categories.palaces[p] = []);

articles.forEach(art => {
  let matchedStar = null;
  for (const s of STAR_NAMES) {
    if (art.toUpperCase().includes(s)) {
      matchedStar = s;
      categories.stars[s].push(art);
      break;
    }
  }

  let matchedPalace = null;
  for (const p of PALACE_NAMES) {
    if (art.toUpperCase().includes('CUNG ' + p) || art.toUpperCase().includes(p + ' CUNG')) {
      matchedPalace = p;
      categories.palaces[p].push(art);
      break;
    }
  }

  if (!matchedStar && !matchedPalace) {
    if (/nguyên lý|an sao|cách cục|vận hạn|đại vận|tiểu vận|phương pháp/i.test(art)) {
      categories.principles.push(art);
    } else {
      categories.general.push(art);
    }
  }
});

console.log('--- Classification Summary ---');
STAR_NAMES.forEach(s => {
  if (categories.stars[s].length > 0) {
    console.log(`Star ${s}: ${categories.stars[s].length} entries`);
  }
});

PALACE_NAMES.forEach(p => {
  if (categories.palaces[p].length > 0) {
    console.log(`Palace ${p}: ${categories.palaces[p].length} entries`);
  }
});
console.log('Principles:', categories.principles.length);
console.log('General:', categories.general.length);

fs.writeFileSync('buudinh_tuvi_database.json', JSON.stringify(categories, null, 2), 'utf8');
console.log('Successfully saved buudinh_tuvi_database.json!');

