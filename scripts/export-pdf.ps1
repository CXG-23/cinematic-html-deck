<#
.SYNOPSIS
  Export an offline HTML presentation or minimalist A4 speech HTML to PDF via headless Microsoft Edge.
.DESCRIPTION
  Uses an isolated temporary Edge profile (--user-data-dir) so it never collides with open Edge windows,
  omits browser headers/footers, waits for completion, and reports file size + estimated PDF page count.
.EXAMPLE
  .\export-pdf.ps1 -InputHtml ".\my-deck.html" -OutputPdf ".\my-deck-16p.pdf" -PrintQuery
.EXAMPLE
  .\export-pdf.ps1 -InputHtml ".\speech.html" -OutputPdf ".\speech.pdf"
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$InputHtml,

  [Parameter(Mandatory = $true)]
  [string]$OutputPdf,

  [switch]$PrintQuery,

  [string]$EdgePath = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $InputHtml)) {
  throw "Input HTML not found: $InputHtml"
}
if (-not (Test-Path $EdgePath)) {
  $alt = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
  if (Test-Path $alt) { $EdgePath = $alt } else { throw "msedge.exe not found at $EdgePath" }
}

$absIn = (Resolve-Path $InputHtml).Path
$outDir = Split-Path -Parent $OutputPdf
if ($outDir -and -not (Test-Path $outDir)) {
  New-Item -ItemType Directory -Path $outDir -Force | Out-Null
}
$absOut = if ([System.IO.Path]::IsPathRooted($OutputPdf)) {
  $OutputPdf
} else {
  Join-Path (Get-Location).Path $OutputPdf
}

$fileUrl = "file:///" + ($absIn -replace "\\", "/")
if ($PrintQuery) {
  $fileUrl += "?print=1"
}

$tmpProfile = Join-Path ([System.IO.Path]::GetTempPath()) ("edge_deck_pdf_" + [guid]::NewGuid().ToString("N").Substring(0, 8))
$argsList = @(
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--virtual-time-budget=4000",
  "--user-data-dir=`"$tmpProfile`"",
  "--print-to-pdf=`"$absOut`"",
  "`"$fileUrl`""
)

try {
  $proc = Start-Process -FilePath $EdgePath -ArgumentList $argsList -Wait -PassThru -NoNewWindow
  if ($proc.ExitCode -ne 0 -or -not (Test-Path $absOut)) {
    throw "Edge PDF export failed (ExitCode=$($proc.ExitCode))."
  }
  $fi = Get-Item $absOut
  $rawBytes = [System.IO.File]::ReadAllBytes($absOut)
  $pdfText = [System.Text.Encoding]::ASCII.GetString($rawBytes)
  $pageCount = ([regex]::Matches($pdfText, "/Type\s*/Page\b")).Count
  Write-Output "OK | Output: $absOut | Size: $($fi.Length) bytes | Pages: $pageCount"
} finally {
  if (Test-Path $tmpProfile) {
    Remove-Item -Path $tmpProfile -Recurse -Force -ErrorAction SilentlyContinue
  }
}
