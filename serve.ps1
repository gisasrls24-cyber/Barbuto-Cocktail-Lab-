$ErrorActionPreference = 'Stop'

# Semplice server statico PowerShell per la cartella corrente
$port = 8000
$prefix = "http://localhost:$port/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Host "Server avviato su $prefix"

function Get-ContentType($path) {
  switch ([System.IO.Path]::GetExtension($path).ToLower()) {
    ".html" { return "text/html" }
    ".css"  { return "text/css" }
    ".js"   { return "application/javascript" }
    ".svg"  { return "image/svg+xml" }
    default { return "text/plain" }
  }
}

while ($listener.IsListening) {
  try {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $localPath = $request.Url.AbsolutePath.TrimStart('/');
    if ([string]::IsNullOrEmpty($localPath)) { $localPath = 'index.html' }
    $filePath = Join-Path -Path (Get-Location) -ChildPath $localPath

    if (Test-Path $filePath) {
      $bytes = [System.IO.File]::ReadAllBytes($filePath)
      $response.ContentType = Get-ContentType $filePath
      $response.ContentLength64 = $bytes.Length
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $response.StatusCode = 404
      $msg = [System.Text.Encoding]::UTF8.GetBytes("Not Found")
      $response.OutputStream.Write($msg, 0, $msg.Length)
    }
    $response.OutputStream.Close()
  } catch {
    Write-Host $_.Exception.Message
  }
}