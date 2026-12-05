# Creates the Desktop shortcut that starts the local DevLaunch site and opens it
# in the browser. Re-run this if the project folder moves.
$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$launcher = Join-Path $root 'Launch DevLaunch.cmd'
$icon = Join-Path $root 'public\devlaunch.ico'

if (-not (Test-Path $launcher)) { throw "Launcher not found: $launcher" }

$desktop = [Environment]::GetFolderPath('Desktop')
$link = Join-Path $desktop 'DevLaunch - Free Junior Dev Course.lnk'

$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($link)
$shortcut.TargetPath = Join-Path $env:SystemRoot 'System32\cmd.exe'
$shortcut.Arguments = '/c ""' + $launcher + '""'
$shortcut.WorkingDirectory = $root
$shortcut.WindowStyle = 7
if (Test-Path $icon) { $shortcut.IconLocation = $icon + ',0' }
$shortcut.Description = 'DevLaunch - free junior software development course (runs on this computer)'
$shortcut.Save()

Write-Output "Created $link"
