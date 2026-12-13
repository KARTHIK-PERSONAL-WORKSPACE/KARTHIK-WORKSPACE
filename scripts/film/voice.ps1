# Voice-over for the overview film MP4 (called by scripts/render-film.mjs).
#
# Reads a JSON list of { file, ssml } and writes one WAV per line using a
# Windows speech voice: the Indian English male voice (Microsoft Ravi) by
# default, the same voice the film uses in the browser on Windows.
#
#   powershell -ExecutionPolicy Bypass -File voice.ps1 lines.json outDir [voiceName] [rate]
param(
  [Parameter(Mandatory = $true)][string]$Lines,
  [Parameter(Mandatory = $true)][string]$OutDir,
  [string]$VoiceName = 'Microsoft Ravi',
  [double]$Rate = 0.92
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.DataReader, Windows.Storage.Streams, ContentType = WindowsRuntime]

# WinRT async calls, waited on from PowerShell.
$asTask = [System.WindowsRuntimeSystemExtensions].GetMethods() |
  Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } |
  Select-Object -First 1
function Wait-Operation($operation, [Type]$resultType) {
  $task = $asTask.MakeGenericMethod($resultType).Invoke($null, @($operation))
  $null = $task.Wait(-1)
  return $task.Result
}

$voices = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices
$voice = $voices | Where-Object { $_.DisplayName -eq $VoiceName } | Select-Object -First 1
if (-not $voice) { $voice = $voices | Where-Object { $_.Language -eq 'en-IN' -and $_.Gender -eq 'Male' } | Select-Object -First 1 }
if (-not $voice) { throw "No Indian English male voice found. Installed: $(($voices | ForEach-Object DisplayName) -join ', ')" }

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$synth.Voice = $voice
$synth.Options.SpeakingRate = $Rate
Write-Output "Voice: $($voice.DisplayName) ($($voice.Language))"

$items = Get-Content -Raw -Encoding UTF8 $Lines | ConvertFrom-Json
New-Item -ItemType Directory -Force $OutDir | Out-Null
foreach ($item in $items) {
  $stream = Wait-Operation ($synth.SynthesizeSsmlToStreamAsync($item.ssml)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
  $size = [uint32]$stream.Size
  $reader = New-Object Windows.Storage.Streams.DataReader($stream.GetInputStreamAt(0))
  $null = Wait-Operation ($reader.LoadAsync($size)) ([uint32])
  $bytes = New-Object byte[] $size
  $reader.ReadBytes($bytes)
  $path = Join-Path $OutDir $item.file
  [System.IO.File]::WriteAllBytes($path, $bytes)
  $reader.Dispose()
  $stream.Dispose()
  Write-Output "Wrote $($item.file)"
}
