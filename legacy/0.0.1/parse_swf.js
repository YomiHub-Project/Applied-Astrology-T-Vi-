const fs = require('fs');
const path = require('path');

const swfPath = 'D:\\Drive\\OneDrive\\OneDrive\\Visicons - Văn Bản & Mẫu Văn Bản\\A.I Code\\A.I Code - Applied Astrology (Tử Vi)\\Tử Vi Ứng Dụng - Bửu Đình.swf';
const buf = fs.readFileSync(swfPath);

console.log('SWF File Size:', buf.length);

// In SWF:
// Header: 3 bytes sig, 1 byte ver, 4 bytes file length, then RECT, then 2 bytes frameRate, 2 bytes totalFrames.
let pos = 8;
// Read RECT
const firstByte = buf.readUInt8(pos);
const nBits = firstByte >> 3;
const totalBits = 5 + nBits * 4;
const totalBytes = Math.ceil(totalBits / 8);
pos += totalBytes;
const frameRate = buf.readUInt16LE(pos) / 256;
pos += 2;
const totalFrames = buf.readUInt16LE(pos);
pos += 2;
console.log({ frameRate, totalFrames, pos });

const tagTypes = {};
const stringsFound = new Set();
let textBlocks = [];

while (pos < buf.length - 2) {
  const tagCodeAndLength = buf.readUInt16LE(pos);
  pos += 2;
  let tagType = tagCodeAndLength >> 6;
  let tagLength = tagCodeAndLength & 0x3F;
  if (tagLength === 0x3F) {
    if (pos + 4 > buf.length) break;
    tagLength = buf.readUInt32LE(pos);
    pos += 4;
  }
  tagTypes[tagType] = (tagTypes[tagType] || 0) + 1;

  if (pos + tagLength > buf.length) break;

  // Tag 11 = DefineText, Tag 33 = DefineText2, Tag 37 = DefineEditText, Tag 12 = DoAction, Tag 59 = DoInitAction
  if (tagType === 12 || tagType === 59 || tagType === 37 || tagType === 11 || tagType === 33) {
    const slice = buf.subarray(pos, pos + tagLength);
    // scan for strings in slice
    let strStart = -1;
    for (let i = 0; i < slice.length; i++) {
      const b = slice[i];
      // printable ascii or utf-8 byte
      if (b >= 32 && b <= 126 || b >= 160) {
        if (strStart === -1) strStart = i;
      } else if (b === 0 || b === 10 || b === 13) {
        if (strStart !== -1 && (i - strStart) >= 4) {
          const s = slice.subarray(strStart, i).toString('utf8').trim();
          if (s.length >= 4 && !/^[0-9\.\-\_\s]+$/.test(s)) {
            stringsFound.add(s);
          }
        }
        strStart = -1;
      }
    }
  }

  pos += tagLength;
}

console.log('Tag Counts:', tagTypes);
console.log('Total Unique Strings Found:', stringsFound.size);

const sampleStrings = [...stringsFound].slice(0, 100);
fs.writeFileSync('swf_strings_sample.json', JSON.stringify(sampleStrings, null, 2), 'utf8');

// Filter strings that look Vietnamese or astrological
const vnAstrology = [...stringsFound].filter(s => {
  return /Tử Vi|Bửu Đình|Mệnh|Thân|Cung|Sao|Đại Vận|Tiểu Vận|Thiên Bàn|Địa Bàn|Chính Tinh|Tuần|Triệt|Hóa|Bát Tự|Can|Chi|Giáp|Ất|Bính|Đinh|Mậu|Kỷ|Canh|Tân|Nhâm|Quý|Tí|Sửu|Dần|Mão|Thìn|Tị|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi/i.test(s);
});

console.log('Vietnamese Astrology Strings Found:', vnAstrology.length);
fs.writeFileSync('swf_astrology_data.json', JSON.stringify(vnAstrology, null, 2), 'utf8');
console.log('Saved swf_astrology_data.json');

