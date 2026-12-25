param(
  [Parameter(Mandatory = $true)]
  [string]$Url
)

$cleanUrl = $Url.Trim().TrimEnd("/")
$outreachDir = Join-Path (Split-Path -Parent $PSScriptRoot) "outreach"

if (-not (Test-Path $outreachDir)) {
  Write-Error "outreach directory not found at $outreachDir"
  exit 1
}

$files = Get-ChildItem -Path $outreachDir -Filter "*.md"
$totalReplacements = 0

foreach ($file in $files) {
  $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
  $count = ([regex]::Matches($content, [regex]::Escape("[PORTFOLIO_URL]"))).Count
  if ($count -gt 0) {
    $updated = $content.Replace("[PORTFOLIO_URL]", $cleanUrl)
    Set-Content -Path $file.FullName -Value $updated -NoNewline -Encoding UTF8
    $totalReplacements += $count
    Write-Host ("Updated {0}: {1} replacement(s)" -f $file.Name, $count)
  } else {
    Write-Host ("Skipped {0}: 0 placeholders found" -f $file.Name)
  }
}

Write-Host ("Done. Total replacements: {0} -> {1}" -f $totalReplacements, $cleanUrl)
