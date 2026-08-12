param(
  [string]$Url,
  [string]$OutputDirectory = "visual-report",
  [string]$BrowserPath,
  [int]$Port = 0
)

$ErrorActionPreference = "Stop"
$projectRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot ".."))

if (-not $BrowserPath) {
  $browserCandidates = @(
    "C:\Program Files\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
  )
  $BrowserPath = $browserCandidates |
    Where-Object { Test-Path -LiteralPath $_ } |
    Select-Object -First 1
}

if (-not $BrowserPath -or -not (Test-Path -LiteralPath $BrowserPath)) {
  throw "Chrome ou Edge não encontrado. Informe -BrowserPath."
}

$outputPath = if ([IO.Path]::IsPathRooted($OutputDirectory)) {
  [IO.Path]::GetFullPath($OutputDirectory)
} else {
  [IO.Path]::GetFullPath((Join-Path $projectRoot $OutputDirectory))
}
New-Item -ItemType Directory -Force -Path $outputPath | Out-Null

$serverProcess = $null
$baseUrl = $Url
$tempProfiles = [Collections.Generic.List[string]]::new()

try {
  if (-not $baseUrl) {
    if ($Port -eq 0) {
      $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, 0)
      $listener.Start()
      $Port = $listener.LocalEndpoint.Port
      $listener.Stop()
    }

    $python = Get-Command python -ErrorAction Stop
    $serverParameters = @{
      FilePath = $python.Source
      ArgumentList = @("-m", "http.server", "$Port", "--bind", "127.0.0.1")
      WorkingDirectory = $projectRoot
      WindowStyle = "Hidden"
      PassThru = $true
    }
    $serverProcess = Start-Process @serverParameters
    $baseUrl = "http://127.0.0.1:$Port"

    $ready = $false
    for ($attempt = 0; $attempt -lt 30; $attempt++) {
      try {
        $response = Invoke-WebRequest -UseBasicParsing "$baseUrl/" -TimeoutSec 1
        if ($response.StatusCode -eq 200) { $ready = $true; break }
      } catch {
        # O servidor ainda está iniciando.
      }
      Start-Sleep -Milliseconds 120
    }
    if (-not $ready) { throw "O servidor local não respondeu em $baseUrl." }
  }

  $cases = @(
    @{ Name = "home-light-500"; Theme = "light"; State = "home"; Width = 500; Height = 1000 },
    @{ Name = "home-dark-500"; Theme = "dark"; State = "home"; Width = 500; Height = 1000 },
    @{ Name = "more-light-500"; Theme = "light"; State = "more"; Width = 500; Height = 1000 },
    @{ Name = "more-dark-500"; Theme = "dark"; State = "more"; Width = 500; Height = 1000 },
    @{ Name = "entry-light-500"; Theme = "light"; State = "entry"; Width = 500; Height = 1000 },
    @{ Name = "entry-dark-360"; Theme = "dark"; State = "entry"; Width = 360; Height = 780 },
    @{ Name = "entry-selected-dark-360"; Theme = "dark"; State = "entry-selected"; Width = 360; Height = 780 }
  )

  $results = foreach ($case in $cases) {
    $profilePath = Join-Path ([IO.Path]::GetTempPath()) ("diares-visual-" + [Guid]::NewGuid().ToString("N"))
    $tempProfiles.Add($profilePath)
    New-Item -ItemType Directory -Force -Path $profilePath | Out-Null

    $screenshotPath = Join-Path $outputPath ($case.Name + ".png")
    $targetUrl = "$baseUrl/tools/visual-harness.html?theme=$($case.Theme)&state=$($case.State)&width=$($case.Width)&height=$($case.Height)"
    $browserArgs = @(
      "--headless=new",
      "--disable-gpu",
      "--disable-default-apps",
      "--no-first-run",
      "--hide-scrollbars",
      "--user-data-dir=$profilePath",
      "--window-size=$($case.Width),$($case.Height)",
      "--virtual-time-budget=2800",
      "--screenshot=$screenshotPath",
      $targetUrl
    )

    $browserParameters = @{
      FilePath = $BrowserPath
      ArgumentList = $browserArgs
      WindowStyle = "Hidden"
      Wait = $true
      PassThru = $true
    }
    $browserProcess = Start-Process @browserParameters
    if ($browserProcess.ExitCode -ne 0 -or -not (Test-Path -LiteralPath $screenshotPath)) {
      throw "Falha ao capturar $($case.Name)."
    }

    [ordered]@{
      name = $case.Name
      theme = $case.Theme
      state = $case.State
      viewport = "$($case.Width)x$($case.Height)"
      file = $screenshotPath
    }
  }

  $reportPath = Join-Path $outputPath "report.json"
  [ordered]@{
    generatedAt = (Get-Date).ToString("o")
    browser = $BrowserPath
    baseUrl = $baseUrl
    captures = $results
  } | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $reportPath -Encoding UTF8

  Write-Host "Inspeção visual concluída: $outputPath"
  $results | ForEach-Object { Write-Host "  $($_.file)" }
} finally {
  if ($serverProcess -and -not $serverProcess.HasExited) {
    Stop-Process -Id $serverProcess.Id -Force -ErrorAction SilentlyContinue
  }

  $tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
  foreach ($profilePath in $tempProfiles) {
    $resolvedProfile = [IO.Path]::GetFullPath($profilePath)
    if ($resolvedProfile.StartsWith($tempRoot, [StringComparison]::OrdinalIgnoreCase) -and
        (Split-Path $resolvedProfile -Leaf).StartsWith("diares-visual-")) {
      Remove-Item -LiteralPath $resolvedProfile -Recurse -Force -ErrorAction SilentlyContinue
    }
  }
}
