const fs = require('fs');
const path = require('path');

const scriptTag = '<script src="/dashboard-console-capture.js"></script>';

function injectScript(filePath) {
  try {
    let html = fs.readFileSync(filePath, 'utf8');
    
    if (html.includes('dashboard-console-capture.js')) {
      console.log(`✓ Script already present in ${filePath}`);
      return;
    }
    
    if (html.includes('</head>')) {
      html = html.replace('</head>', `  ${scriptTag}\n</head>`);
    } else if (html.includes('<body')) {
      html = html.replace('<body', `${scriptTag}\n<body`);
    } else {
      console.log(`✗ Could not inject script in ${filePath}`);
      return;
    }
    
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`✓ Injected console capture script into ${filePath}`);
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

const outDir = path.join(process.cwd(), '.next');
if (fs.existsSync(outDir)) {
  console.log('Injecting console capture script into HTML files...\n');
  walkDir(outDir);
  console.log('\nConsole capture script injection complete!');
} else {
  console.log('Build output directory not found. Run "bun run build" first.');
}