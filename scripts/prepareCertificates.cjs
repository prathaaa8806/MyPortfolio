const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const outDir = path.join(__dirname, '..', 'public', 'certificates');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Copy canonical certificate PDFs (only if source files exist)
const uploadedDir = 'C:\\Users\\PRATHA MORE\\.gemini\\antigravity\\brain\\d0e93512-d2a7-4b62-8bbd-c0687706c684\\.user_uploaded';
const files = {
  msbte: path.join(uploadedDir, 'media_1794925474745_901a9614.pdf'),
  research: path.join(uploadedDir, 'media_1794925474746_b878b93f.pdf'),
  csism: path.join(uploadedDir, 'media_1794925494611_0d68ed05.pdf')
};

const missingSources = Object.entries(files)
  .filter(([, filePath]) => !fs.existsSync(filePath))
  .map(([, filePath]) => filePath);

if (missingSources.length > 0) {
  console.error('Missing source certificate PDFs:', missingSources.join(', '));
  process.exit(1);
}

fs.copyFileSync(files.msbte, path.join(outDir, 'msbte-competition-certificate.pdf'));
fs.copyFileSync(files.research, path.join(outDir, 'research-paper-certificate.pdf'));
fs.copyFileSync(files.csism, path.join(outDir, 'csism-internship-certificate.pdf'));

console.log('PDFs successfully copied to public/certificates/');

// 2. Extract JPEG from PDF stream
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

const rawMsbte = path.join(outDir, 'raw-msbte.jpg');
const finalCsism = path.join(outDir, 'csism-internship-certificate.jpg');

extractJpeg(files.msbte, rawMsbte);
extractJpeg(files.csism, finalCsism);

// Rotate MSBTE image using powershell script written to a temp file
const ps1File = path.join(__dirname, 'rotate.ps1');
const ps1Content = `
Add-Type -AssemblyName System.Drawing
$in = "${rawMsbte.replace(/\\/g, '\\\\')}"
$out = "${path.join(outDir, 'msbte-competition-certificate.jpg').replace(/\\/g, '\\\\')}"
$img = [System.Drawing.Image]::FromFile($in)
$img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone)
$img.Save($out, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$img.Dispose()
Write-Output "Successfully rotated MSBTE"
`;
fs.writeFileSync(ps1File, ps1Content);

try {
  const res = execSync(`powershell -ExecutionPolicy Bypass -File "${ps1File}"`);
  console.log(res.toString());
  fs.unlinkSync(ps1File);
  if (fs.existsSync(rawMsbte)) fs.unlinkSync(rawMsbte);
} catch (err) {
  console.error('PS1 rotation error:', err.message);
}

console.log('Certificate images prepared.');
