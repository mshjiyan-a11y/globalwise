#!/usr/bin/env pwsh
# Batch update HTML files to use shared-layout.js
# This script adds <script src="assets/js/shared-layout.js"></script> after <body> tag
# The shared-layout.js will automatically remove old headers and footers and inject new ones

$projectPath = "C:\Users\mshji\OneDrive\Masaüstü\global\globalwise"
$htmlFiles = Get-ChildItem -Path $projectPath -Filter "*.html" | Where-Object { $_.Name -ne "index.html" }

foreach ($file in $htmlFiles) {
    $filePath = $file.FullName
    $content = Get-Content -Path $filePath -Raw
    
    # Check if file already has the script tag
    if ($content -notmatch 'shared-layout\.js') {
        Write-Host "Processing: $($file.Name)"
        
        # Add script tag right after <body> tag
        $newContent = $content -replace '(<body[^>]*>)', '$1\n<script src="assets/js/shared-layout.js"><\/script>'
        
        # Save updated content
        Set-Content -Path $filePath -Value $newContent -Encoding UTF8
        Write-Host "✓ Updated $($file.Name)"
    } else {
        Write-Host "⊘ Skipped $($file.Name) - already has shared-layout.js"
    }
}

Write-Host "Batch processing complete!"


