const fs = require('fs');
const path = require('path');

function escapePdfText(str) {
  if (!str) return '';
  return str
    .replace(/\u2022/g, '\x95') // WinAnsi bullet
    .replace(/\u2013/g, '\x96') // WinAnsi en-dash
    .replace(/\u2014/g, '\x97') // WinAnsi em-dash
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    if ((currentLine + ' ' + word).trim().length <= maxChars) {
      currentLine = (currentLine + ' ' + word).trim();
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

function generateResumePdf() {
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const marginX = 36;
  const contentWidth = pageWidth - marginX * 2; // 523.28 pt

  let stream = '';

  const setColor = (r, g, b) => {
    stream += `${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)} rg\n`;
  };
  const setStrokeColor = (r, g, b) => {
    stream += `${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)} RG\n`;
  };
  const drawLine = (x1, y1, x2, y2, width = 1) => {
    stream += `q ${width} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q\n`;
  };
  const drawRect = (x, y, w, h, fill = true, stroke = false) => {
    const op = fill && stroke ? 'B' : fill ? 'f' : 's';
    stream += `q ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${op} Q\n`;
  };
  const drawText = (text, x, y, font = '/F1', size = 10, r = 32, g = 27, b = 28) => {
    stream += `BT\n${font} ${size} Tf\n`;
    setColor(r, g, b);
    stream += `${x.toFixed(2)} ${y.toFixed(2)} Td\n(${escapePdfText(text)}) Tj\nET\n`;
  };

  // Preserved top accent banners (Primary Crimson #C92336 & Deep Crimson #7E1C2A)
  setColor(201, 35, 54);
  drawRect(0, pageHeight - 6, pageWidth, 6, true, false);
  setColor(126, 28, 42);
  drawRect(0, pageHeight - 8.5, pageWidth, 2.5, true, false);

  let currentY = pageHeight - 32;

  // 01. HEADER
  drawText('PRATHA VAIBHAV MORE', marginX, currentY, '/F2', 20, 32, 27, 28);
  currentY -= 15;

  drawText('AI & ML Student | Aspiring AI Engineer | Full Stack Developer', marginX, currentY, '/F2', 9.5, 201, 35, 54);
  currentY -= 12.5;

  const contactText = '+91 9423470792 / +91 8830872371  |  prathamore8806@gmail.com  |  Palghar, Maharashtra - 401502';
  drawText(contactText, marginX, currentY, '/F1', 8.5, 110, 102, 101);
  currentY -= 11.5;

  const linksText = 'GitHub: github.com/prathaaa8806  |  LinkedIn: linkedin.com/in/pratha-more-9598a931a';
  drawText(linksText, marginX, currentY, '/F1', 8.5, 201, 35, 54);
  currentY -= 9;

  setStrokeColor(222, 214, 206);
  drawLine(marginX, currentY, marginX + contentWidth, currentY, 1.2);
  currentY -= 8;

  // Section Header Generator (clean top breathing room + preserved palette)
  const drawSectionHeader = (title) => {
    currentY -= 8.5;
    setColor(245, 242, 237); // #F5F2ED
    drawRect(marginX - 2, currentY - 3, contentWidth + 4, 15, true, false);

    setColor(201, 35, 54); // #C92336
    drawRect(marginX - 2, currentY - 3, 3.2, 15, true, false);

    drawText(title.toUpperCase(), marginX + 7, currentY + 1.5, '/F2', 9.2, 32, 27, 28);
    currentY -= 14.5;
  };

  // 02. PROFESSIONAL SUMMARY
  drawSectionHeader('Professional Summary');
  const summary =
    'Dedicated and forward-thinking Artificial Intelligence & Machine Learning student with a completed Diploma in Computer Engineering. Experienced in full-stack development, Python programming, intelligent applications, and computer vision systems. Passionate about solving real-world challenges through machine learning, intuitive UI/UX design, and scalable software solutions. Proven track record in rapid prototyping, system troubleshooting, and collaborative technical leadership.';
  const summaryLines = wrapText(summary, 114);
  summaryLines.forEach((line) => {
    drawText(line, marginX, currentY, '/F1', 8.6, 110, 102, 101);
    currentY -= 11.5;
  });

  // 03. SKILLS
  drawSectionHeader('Skills');
  const skillGroups = [
    { label: 'Programming Languages:', val: 'Python, C#, JavaScript (ES6+), SQL, C, HTML5, CSS3' },
    { label: 'Frameworks & Technologies:', val: '.NET 8, WPF, React.js, Tailwind CSS, Node.js, Express, Three.js, PHP' },
    { label: 'AI / ML & Computer Vision:', val: 'Machine Learning, OpenCV, MediaPipe, Groq API, NumPy, Pandas, Ollama, Streamlit' },
    { label: 'Tools & Platforms:', val: 'Git, GitHub, VS Code, Postman, Vite, MongoDB, MySQL, UI/UX Wireframing' },
    { label: 'Soft Skills:', val: 'Analytical Problem Solving, Leadership, Teamwork, Technical Communication, Adaptability, Fast Learner' },
    { label: 'Languages:', val: 'English (Fluent), Marathi (Native), Hindi (Fluent)' }
  ];

  skillGroups.forEach((sg) => {
    drawText(sg.label, marginX, currentY, '/F2', 8.5, 32, 27, 28);
    const valLines = wrapText(sg.val, 84);
    valLines.forEach((vLine, idx) => {
      drawText(vLine, marginX + 136, currentY, '/F1', 8.4, 110, 102, 101);
      if (idx < valLines.length - 1) currentY -= 10.5;
    });
    currentY -= 11.5;
  });

  // 04. WORK EXPERIENCE
  drawSectionHeader('Work Experience');
  drawText('CSISM Technologies  \u2014  Web Development Intern', marginX, currentY, '/F2', 9, 32, 27, 28);
  drawText('2 June 2025 \u2013 2 September 2025', marginX + contentWidth - 132, currentY, '/F2', 8.3, 201, 35, 54);
  currentY -= 11;

  drawText('Technologies: HTML, CSS, JavaScript, SQL, PHP', marginX, currentY, '/F1', 8.4, 126, 28, 42);
  currentY -= 10.5;

  drawText(
    'Address: B/102, Ambo Patil Estate, Above Canara Bank, Tirupati Nagar Phase-I, Virar West, Mumbai, Maharashtra 401303',
    marginX,
    currentY,
    '/F1',
    8,
    110,
    102,
    101
  );
  currentY -= 8;

  // 05. EDUCATION (Exact Single-Column ATS Sequence)
  drawSectionHeader('Education');
  const eduItems = [
    {
      degree: 'B.Tech in Artificial Intelligence and Machine Learning',
      status: '2026 \u2013 Present',
      institute: 'S.T. John College of Engineering and Management, Palghar',
      details: 'Focus: Machine Learning Fundamentals, Neural Reasoning, Algorithms, Intelligent Systems'
    },
    {
      degree: 'Diploma in Computer Engineering',
      status: 'Completed (2024\u20132026)',
      institute: 'S.T. John College of Engineering and Management, Palghar',
      details: 'Coursework: Software Engineering, Computer Graphics, Operating Systems, Database Management (MySQL)'
    },
    {
      degree: '12th CBSE Board (Science)',
      status: 'Completed (2024)',
      institute: 'S.T. John International School, Palghar',
      details: null
    },
    {
      degree: '10th CBSE Board',
      status: 'Completed (2022)',
      institute: 'S.T. John International School, Palghar',
      details: null
    }
  ];

  eduItems.forEach((item) => {
    drawText(item.degree, marginX, currentY, '/F2', 8.8, 32, 27, 28);
    drawText(item.status, marginX + contentWidth - 122, currentY, '/F2', 8.3, 201, 35, 54);
    currentY -= 10.5;

    drawText(item.institute, marginX, currentY, '/F3', 8.3, 126, 28, 42);
    currentY -= item.details ? 10 : 12.5;

    if (item.details) {
      drawText(item.details, marginX + 6, currentY, '/F1', 8.1, 110, 102, 101);
      currentY -= 12.5;
    }
  });

  // 06. RESEARCH PUBLICATIONS
  drawSectionHeader('Research Publications');
  const pubTitleLines = wrapText(
    'AUREVIX: A Smart Gesture-Controlled Center with Multi-Mode Recognition and Voice Input for Human-Computer Interaction',
    86
  );
  pubTitleLines.forEach((line, idx) => {
    drawText(line, marginX, currentY, '/F2', 8.7, 32, 27, 28);
    if (idx === 0) {
      drawText('7 March 2026', marginX + contentWidth - 62, currentY, '/F2', 8.3, 201, 35, 54);
    }
    currentY -= 10.5;
  });

  drawText(
    'Role: Co-Author  |  Journal: International Journal of Advanced Research (IJAR)',
    marginX,
    currentY,
    '/F3',
    8.3,
    126,
    28,
    42
  );
  currentY -= 10.5;

  drawText(
    'Volume 14, Issue 03, Pages 603\u2013615  |  DOI: 10.21474/IJAR01/22977',
    marginX,
    currentY,
    '/F1',
    8.2,
    110,
    102,
    101
  );
  currentY -= 8;

  // 07. PROJECTS (5 Projects — AETHER First)
  drawSectionHeader('Projects');
  const projects = [
    {
      title: 'AETHER \u2013 Voice-Enabled AI Desktop Companion',
      tech: 'C#, .NET 8, WPF, Groq API',
      bullets: [
        'Built a Windows desktop companion integrating Groq streaming chat, Alt+S screen vision, and Edge-TTS / SAPI 5 voice output.',
        'Implemented Win32 CPU/RAM telemetry, Windows app/volume control, global hotkeys, and Ghost Agent dossier tasks.'
      ]
    },
    {
      title: 'Aurevix \u2013 Real-Time AI Gesture Recognition Interface',
      tech: 'Python, OpenCV, MediaPipe, PySide6',
      bullets: [
        'Developed a touchless computer vision interface utilizing 21-point hand landmark tracking for contactless Human-Computer Interaction.',
        'Optimized video frame processing pipelines for low-latency gesture detection under varying ambient lighting conditions.'
      ]
    },
    {
      title: 'EDITH \u2013 AI-Powered Queue & Crowd Prediction System',
      tech: 'Python, Machine Learning, Streamlit',
      bullets: [
        'Engineered predictive queue forecasting models analyzing temporal arrival patterns to optimize service point staffing.',
        'Built an interactive Streamlit telemetry dashboard featuring dynamic wait-time estimation, bottleneck alerts, and density heatmaps.'
      ]
    },
    {
      title: 'AcreMatrix \u2013 AI-Powered Real Estate Valuation System',
      tech: 'React, Node.js, Express, MongoDB, Ollama',
      bullets: [
        'Architected full-stack MERN real estate intelligence platform with regression pricing pipelines and localized geographic analytics.',
        'Integrated local Ollama LLMs to generate automated, transparent natural-language valuation rationales for property buyers.'
      ]
    },
    {
      title: 'Loop of Legends \u2013 RPG Web Game Platform',
      tech: 'JavaScript, Canvas, CSS3, LocalStorage',
      bullets: [
        'Architected an interactive browser RPG featuring turn-based combat mechanics, hero state progression, and custom sound design.',
        'Engineered high-performance 2D canvas rendering and persistent client-side game state using LocalStorage.'
      ]
    }
  ];

  projects.forEach((p) => {
    drawText(p.title, marginX, currentY, '/F2', 8.8, 32, 27, 28);
    drawText(`[ ${p.tech} ]`, marginX + contentWidth - 188, currentY, '/F3', 7.9, 201, 35, 54);
    currentY -= 10.5;

    p.bullets.forEach((b) => {
      drawText('\u2013', marginX + 6, currentY, '/F1', 8.1, 201, 35, 54);
      const bLines = wrapText(b, 118);
      bLines.forEach((bLine) => {
        drawText(bLine, marginX + 14, currentY, '/F1', 8.1, 110, 102, 101);
        currentY -= 9.5;
      });
    });
    currentY -= 3.2;
  });

  // Bottom footer accent bar
  setColor(201, 35, 54);
  drawRect(0, 0, pageWidth, 4, true, false);

  // Compile PDF
  const contentStream = stream;
  const contentLen = Buffer.byteLength(contentStream, 'latin1');

  const obj1 = '<< /Type /Catalog /Pages 2 0 R >>';
  const obj2 = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>';
  const obj3 = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> >>`;
  const obj4 = `<< /Length ${contentLen} >>\nstream\n${contentStream}\nendstream`;
  const obj5 = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  const obj6 = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  const obj7 = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>';

  const allObjs = [obj1, obj2, obj3, obj4, obj5, obj6, obj7];

  let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offsets = [];

  allObjs.forEach((content, idx) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += `${idx + 1} 0 obj\n${content}\nendobj\n`;
  });

  const startXref = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${allObjs.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  offsets.forEach((off) => {
    pdf += `${String(off).padStart(10, '0')} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${allObjs.length + 1} /Root 1 0 R >>\n`;
  pdf += `startxref\n${startXref}\n%%EOF\n`;

  const publicOut = path.resolve(__dirname, '../public/Pratha_Vaibhav_More_Resume.pdf');
  const distOut = path.resolve(__dirname, '../dist/Pratha_Vaibhav_More_Resume.pdf');
  fs.writeFileSync(publicOut, Buffer.from(pdf, 'latin1'));
  if (fs.existsSync(path.dirname(distOut))) {
    fs.writeFileSync(distOut, Buffer.from(pdf, 'latin1'));
  }
  console.log('Successfully generated new resume PDF at:', publicOut, '| Final Y:', currentY.toFixed(2));
}

generateResumePdf();
