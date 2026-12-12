const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const outDir = path.join(__dirname, '..', 'public', 'certificates');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Copy canonical certificate assets (only if source files exist)
const uploadedDir = 'C:\\Users\\PRATHA MORE\\.gemini\\antigravity\\brain\\d0e93512-d2a7-4b62-8bbd-c0687706c684\\.user_uploaded';
const files = {
  msbteImage: path.join(uploadedDir, 'media_1797067690569_5d08ec29.jpg'),
  research: path.join(uploadedDir, 'media_1794925474746_b878b93f.pdf'),
  csism: path.join(uploadedDir, 'media_1794925494611_0d68ed05.pdf')
};

const missingSources = Object.entries(files)
  .filter(([, filePath]) => !fs.existsSync(filePath))
  .map(([, filePath]) => filePath);

if (missingSources.length > 0) {
  console.error('Missing source certificate files:', missingSources.join(', '));
  process.exit(1);
}

fs.copyFileSync(files.msbteImage, path.join(outDir, 'msbte-competition-certificate.jpg'));
fs.copyFileSync(files.research, path.join(outDir, 'research-paper-certificate.pdf'));
fs.copyFileSync(files.csism, path.join(outDir, 'csism-internship-certificate.pdf'));

console.log('Canonical certificates copied to public/certificates/');

// 2. Extract JPEG from CSISM PDF stream and regenerate MSBTE PDF from updated image
function extractJpeg(pdfPath, outPath) {
  const buf = fs.readFileSync(pdfPath);
  const startMarker = Buffer.from([0xFF, 0xD8, 0xFF]);
  const endMarker = Buffer.from([0xFF, 0xD9]);

  const startIdx = buf.indexOf(startMarker);
  const endIdx = buf.indexOf(endMarker, startIdx);
  if (startIdx !== -1 && endIdx !== -1) {
    const jpgBuf = buf.slice(startIdx, endIdx + 2);
    fs.writeFileSync(outPath, jpgBuf);
    console.log('Extracted JPEG to', outPath, 'size:', jpgBuf.length);
    return true;
  }
  return false;
}

const finalCsism = path.join(outDir, 'csism-internship-certificate.jpg');
extractJpeg(files.csism, finalCsism);

execSync(
  `py -c "from PIL import Image; Image.open('${path.join(outDir, 'msbte-competition-certificate.jpg').replace(/\\/g, '/')}').convert('RGB').save('${path.join(outDir, 'msbte-competition-certificate.pdf').replace(/\\/g, '/')}', 'PDF', resolution=150.0)"`
);
console.log('Certificate images and PDFs prepared.');
