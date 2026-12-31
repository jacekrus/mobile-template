param([switch]$PrebuildOnly)
$ErrorActionPreference = 'Stop'
Set-Location "$PSScriptRoot/.."
. "$PSScriptRoot/node-env.ps1"
$env:APP_VARIANT = 'development'
if (!$env:ANDROID_HOME) { $env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk" }
$env:Path = "$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;$env:Path"
# Keep Android's JDK independent from the JDK used to build the Spring API.
$pathJava = Get-Command java.exe -ErrorAction SilentlyContinue
$pathJdk = if ($pathJava) { Split-Path (Split-Path $pathJava.Source) }
$candidates = @($env:ANDROID_JAVA_HOME, $env:JAVA_HOME, $pathJdk, "$env:ProgramFiles\Android\Android Studio\jbr")
$androidJdk = $candidates | Where-Object {
    $_ -and (Test-Path -LiteralPath "$_\bin\javac.exe") -and
    (Test-Path -LiteralPath "$_\release") -and
    (Select-String -Quiet -LiteralPath "$_\release" -Pattern '^JAVA_VERSION="(17|21)(\.|")')
} | Select-Object -First 1
if (!$androidJdk) { throw 'Set ANDROID_JAVA_HOME to JDK 17 or 21 for the Android native build.' }
$env:JAVA_HOME = $androidJdk
if (!(Test-Path -LiteralPath "$androidJdk\lib\security\cacerts") -and $env:GRADLE_OPTS -notmatch 'javax.net.ssl.trustStore=') {
    if (!$pathJdk -or !(Test-Path -LiteralPath "$pathJdk\lib\security\cacerts")) {
        throw 'Install a complete JDK with a trusted CA store (lib/security/cacerts).'
    }
    $env:GRADLE_OPTS += ' "-Djavax.net.ssl.trustStore=' + $pathJdk + '\lib\security\cacerts"'
}
if (!(Test-Path -LiteralPath 'google-services.json')) {
    throw 'Download google-services.json for your Android package first.'
}
node -e "if (!require('./app.config.js').extra.googleWebClientId) console.warn('Enable Google in Firebase Authentication and download google-services.json again, or set EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID.')"
if ($LASTEXITCODE) { exit $LASTEXITCODE }
$sdkMajor = node -p "require('expo/package.json').version.split('.')[0]"
if ($LASTEXITCODE) { exit $LASTEXITCODE }
node node_modules/expo/bin/cli prebuild --platform android --no-install --template "expo-template-bare-minimum@sdk-$sdkMajor"
if ($LASTEXITCODE) { exit $LASTEXITCODE }
if ($PrebuildOnly) { return }
node node_modules/expo/bin/cli run:android
exit $LASTEXITCODE
