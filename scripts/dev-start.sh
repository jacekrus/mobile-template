#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export APP_VARIANT=development
exec npm start -- --dev-client
