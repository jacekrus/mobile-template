$localNode = Join-Path $PSScriptRoot '..\.tools\node_modules'
if (Test-Path -LiteralPath "$localNode\node\bin\node.exe") {
    $env:Path = "$localNode\node\bin;$localNode\.bin;$env:Path"
}
