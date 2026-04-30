#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const projectPath = 'c:\\Users\\mshji\\OneDrive\\Masaüstü\\global\\globalwise';

// Get all HTML files except index.html
const files = fs.readdirSync(projectPath)
    .filter(f => f.endsWith('.html') && f !== 'index.html')
    .map(f => path.join(projectPath, f));

let updated = 0;
let skipped = 0;

files.forEach(filePath => {
    const fileName = path.basename(filePath);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if file already has the script tag
    if (!content.includes('shared-layout.js')) {
        console.log(`Processing: ${fileName}`);
        
        // Add script tag right after <body> tag
        content = content.replace(
            /(<body[^>]*>)/i,
            '$1\n<script src="assets/js/shared-layout.js"></script>'
        );
        
        // Save updated content
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✓ Updated ${fileName}`);
        updated++;
    } else {
        console.log(`⊘ Skipped ${fileName} - already has shared-layout.js`);
        skipped++;
    }
});

console.log(`\nBatch processing complete!`);
console.log(`Updated: ${updated}, Skipped: ${skipped}`);
