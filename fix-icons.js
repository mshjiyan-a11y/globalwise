const fs = require('fs');
const path = require('path');

// Recursive function to find all HTML files
function findHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  files.forEach(file => {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory() && !file.name.startsWith('.')) {
      findHtmlFiles(fullPath, fileList);
    } else if (file.name.endsWith('.html')) {
      fileList.push(fullPath);
    }
  });
  return fileList;
}

// Arrow right SVG pattern
const arrowSvgPattern = /<svg[^>]*fill="none"[^>]*stroke="currentColor"[^>]*stroke-width="2"[^>]*viewBox="0 0 24 24"[^>]*><path d="M5 12h14M12 5l7 7-7 7"\/><\/svg>/g;

// Check circle SVG pattern  
const checkSvgPattern = /<svg[^>]*fill="none"[^>]*stroke="currentColor"[^>]*stroke-width="2"[^>]*viewBox="0 0 24 24"[^>]*><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"\/><\/svg>/g;

// Dark mode toggle SVG pattern
const darkModeSvgPattern = /<svg[^>]*fill="none"[^>]*stroke="currentColor"[^>]*stroke-width="2"[^>]*viewBox="0 0 24 24"[^>]*><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15\.364 6\.364l-\.707-\.707M6\.343 6\.343l-\.707-\.707m12\.728 0l-\.707\.707M6\.343 17\.657l-\.707\.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"\/><\/svg>/g;

// Get all HTML files
const htmlFiles = findHtmlFiles('.');

htmlFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let modified = false;

    // Replace arrow SVG
    if (arrowSvgPattern.test(content)) {
      content = content.replace(arrowSvgPattern, '<i class="fas fa-arrow-right"></i>');
      arrowSvgPattern.lastIndex = 0; // Reset regex
      modified = true;
    }

    // Replace check SVG  
    if (checkSvgPattern.test(content)) {
      content = content.replace(checkSvgPattern, '<i class="fas fa-check-circle"></i>');
      checkSvgPattern.lastIndex = 0; // Reset regex
      modified = true;
    }

    // Replace dark mode SVG
    if (darkModeSvgPattern.test(content)) {
      content = content.replace(darkModeSvgPattern, '<i class="fas fa-moon"></i>');
      darkModeSvgPattern.lastIndex = 0; // Reset regex
      modified = true;
    }

    if (modified) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated: ${file}`);
    }
  } catch (err) {
    console.error(`Error processing ${file}:`, err.message);
  }
});

console.log('Icon replacement complete!');
