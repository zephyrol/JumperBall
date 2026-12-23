# Starts the game once on each given level and closes it as soon as the level is on screen.
# The window opens before the level is built (a level that crashes the renderer still shows a
# window for about 0.7 s), so the signal used is the first "FPS" line the game prints, about
# 1.5 s after start. Usage, from anywhere:
#   pwsh scripts/levels/loadtest.ps1 -Levels (180..192) [-GameDir build\build\Release]
# The save file of the game folder is restored afterwards.
param([int[]]$Levels, [string]$GameDir = (Join-Path $PSScriptRoot '..\..\build\build\Release'))
$exe = Join-Path $GameDir 'GravityGlobe.exe'; $save = Join-Path $GameDir 'save\save.txt'
if (Get-Process GravityGlobe -ErrorAction SilentlyContinue) { 'The game is running: close it first.'; exit 2 }
$out = Join-Path ([IO.Path]::GetTempPath()) "gravityglobe-loadtest-out.txt"; $err = "$out.err"
$backup = Get-Content $save -Raw; $failed = @(); $ok = 0
foreach ($n in $Levels) {
  Set-Content $save "0 0 $n 100000 0 0 1 1 0 0" -NoNewline
  Remove-Item $out, $err -ErrorAction SilentlyContinue
  $p = Start-Process $exe -WorkingDirectory $GameDir -PassThru -WindowStyle Minimized -RedirectStandardOutput $out -RedirectStandardError $err
  $state = 'timeout'
  for ($i = 0; $i -lt 200; $i++) {
    Start-Sleep -Milliseconds 50; $p.Refresh()
    if ($p.HasExited) { $state = 'crash'; break }
    if ((Test-Path $out) -and (Get-Item $out).Length -gt 0) { $state = 'ok'; break }
  }
  if (-not $p.HasExited) { Stop-Process -Id $p.Id -Force; $p.WaitForExit() }
  if ($state -eq 'ok') { $ok++ } else { $failed += "$n ($state)" }
}
Set-Content $save $backup -NoNewline; Remove-Item $out, $err -ErrorAction SilentlyContinue
"levels loaded: $ok / $($Levels.Count)" + $(if ($failed) { " ; failed: $($failed -join ', ')" } else { '' })
if ($failed) { exit 1 }
