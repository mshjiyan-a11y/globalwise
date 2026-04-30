const fs = require('fs');
const path = require('path');

// Emoji to Font Awesome mapping
const emojiMapping = {
  '📧': '<i class="fas fa-envelope"></i>',
  '⚡': '<i class="fas fa-bolt"></i>',
  '✓': '<i class="fas fa-check"></i>',
  '✍️': '<i class="fas fa-pen"></i>',
  '📞': '<i class="fas fa-phone"></i>',
  '💰': '<i class="fas fa-money-bill-wave"></i>',
  '📋': '<i class="fas fa-list"></i>',
  '🔍': '<i class="fas fa-search"></i>',
  '🕐': '<i class="fas fa-clock"></i>',
  '🎯': '<i class="fas fa-bullseye"></i>',
  '🏠': '<i class="fas fa-house"></i>',
  '🏘️': '<i class="fas fa-building"></i>',
  '⭐': '<i class="fas fa-star"></i>',
  '📞': '<i class="fas fa-phone"></i>'
};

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

// Get all HTML files
const htmlFiles = findHtmlFiles('.');

htmlFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let modified = false;

    // Replace all emojis
    for (const [emoji, icon] of Object.entries(emojiMapping)) {
      if (content.includes(emoji)) {
        content = content.split(emoji).join(icon);
        modified = true;
      }
    }

    if (modified) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated: ${file}`);
    }
  } catch (err) {
    console.error(`Error processing ${file}:`, err.message);
  }
});

console.log('Emoji replacement complete!');
