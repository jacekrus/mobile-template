$ErrorActionPreference = 'Stop'
Set-Location "$PSScriptRoot/.."
$env:APP_VARIANT = 'development'
. "$PSScriptRoot/node-env.ps1"
if (!$env:ANDROID_HOME) { $env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk" }
$env:Path = "$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;$env:Path"
npm.cmd start -- --dev-client
exit $LASTEXITCODE
