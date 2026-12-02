const fs = require('fs');
const path = require('path');

const xlDir = path.join(process.env.TEMP, 'xlsx_inspect', 'xl');
const workbookXml = fs.readFileSync(path.join(xlDir, 'workbook.xml'), 'utf8');
const relsXml = fs.readFileSync(path.join(xlDir, '_rels', 'workbook.xml.rels'), 'utf8');

const relMap = {};
for (const m of relsXml.matchAll(/<Relationship[^>]+Id="([^"]+)"[^>]+Target="([^"]+)"/g)) {
  relMap[m[1]] = m[2];
}

console.log('--- Sheets in workbook.xml ---');
const sheets = [];
for (const m of workbookXml.matchAll(/<sheet[^>]+name="([^"]+)"[^>]+sheetId="([^"]+)"[^>]+r:id="([^"]+)"[^>]*\/>/g)) {
  sheets.push({ name: m[1], id: m[2], rId: m[3], target: relMap[m[3]] });
  console.log(`Sheet: "${m[1]}" (sheetId: ${m[2]}, target: ${relMap[m[3]]})`);
}

let sharedStrings = [];
if (fs.existsSync(path.join(xlDir, 'sharedStrings.xml'))) {
  const ssXml = fs.readFileSync(path.join(xlDir, 'sharedStrings.xml'), 'utf8');
  const siMatches = [...ssXml.matchAll(/<si>(.*?)<\/si>/gs)];
  sharedStrings = siMatches.map(si => {
    const tMatches = [...si[1].matchAll(/<t[^>]*>(.*?)<\/t>/gs)];
    return tMatches.map(t => t[1]).join('');
  });
  console.log('Total shared strings:', sharedStrings.length);
}

sheets.forEach(s => {
  console.log('\n========================================');
  console.log(`=== Sheet: ${s.name} (${s.target}) ===`);
  console.log('========================================');
  const filePath = path.join(xlDir, s.target);
  if (!fs.existsSync(filePath)) {
    console.log('File not found:', filePath);
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const rows = [...content.matchAll(/<row[^>]*>(.*?)<\/row>/gs)];
  rows.forEach(r => {
    const cells = [...r[1].matchAll(/<c\s+r="([A-Z0-9]+)"(?:[^>]*t="([a-z]+)")?[^>]*>(?:.*?<v>(.*?)<\/v>)?<\/c>/gs)];
    const rowData = cells.map(c => {
      const ref = c[1];
      const type = c[2];
      const val = c[3];
      if (type === 's' && val !== undefined) {
        return `${ref}: ${sharedStrings[parseInt(val, 10)]}`;
      }
      return `${ref}: ${val !== undefined ? val : ''}`;
    }).filter(Boolean);
    if (rowData.length > 0) {
      console.log(rowData.join(' | '));
    }
  });
});
