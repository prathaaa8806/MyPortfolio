const fs = require('fs');
const path = require('path');

const targetFiles = [
  'src/components/TechMarquee.jsx',
  'src/sections/AboutSection.jsx',
  'src/sections/EducationSection.jsx',
  'src/sections/SkillsSection.jsx',
  'src/sections/ProjectsSection.jsx',
  'src/components/ProjectModal.jsx',
  'src/sections/ExperienceSection.jsx',
  'src/sections/CertificatesSection.jsx',
  'src/components/CertificateViewerModal.jsx',
  'src/sections/ContactSection.jsx',
  'src/sections/Footer.jsx',
  'src/components/BackToTop.jsx',
  'src/components/DeveloperTerminal.jsx'
];

const replacements = [
  { from: /#F5F2E9/g, to: '#F5F2ED' },
  { from: /#EAE9DD/g, to: '#ECE7E0' },
  { from: /#DEDCCF/g, to: '#DED6CE' },
  { from: /#172723/g, to: '#201B1C' },
  { from: /#101B19/g, to: '#201B1C' },
  { from: /#10231F/g, to: '#201B1C' },
  { from: /#59675E/g, to: '#6E6665' },
  { from: /#718078/g, to: '#6E6665' },
  { from: /#89938B/g, to: '#6E6665' },
  { from: /#007F73/g, to: '#C92336' },
  { from: /#35A99A/g, to: '#C92336' },
  { from: /#123D38/g, to: '#7E1C2A' },
  { from: /#A66A3F/g, to: '#7E1C2A' },
  { from: /#D5CB9F/g, to: '#D8C7AD' },
  { from: /#CAC7A7/g, to: '#D8C7AD' },
];

targetFiles.forEach((relPath) => {
  const fullPath = path.resolve(__dirname, '..', relPath);
  if (!fs.existsSync(fullPath)) {
    console.warn('File not found:', fullPath);
    return;
  }
  let content = fs.readFileSync(fullPath, 'utf8');
  let count = 0;
  replacements.forEach(({ from, to }) => {
    const matches = content.match(from);
    if (matches) {
      count += matches.length;
      content = content.replace(from, to);
    }
  });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Updated ${relPath} (${count} replacements)`);
});
