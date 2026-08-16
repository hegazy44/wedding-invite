#!/usr/bin/env bash
# Builds the Angular frontend and the Spring Boot backend into a single
# runnable jar (backend/target/wedding-invite.jar) that serves everything
# from one process/port. Requires internet access to npm + Maven Central.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$ROOT_DIR/frontend"
BACKEND_DIR="$ROOT_DIR/backend"
STATIC_DIR="$BACKEND_DIR/src/main/resources/static"

echo "==> 1/3 Building Angular frontend..."
cd "$FRONTEND_DIR"
if [ ! -d node_modules ]; then
  npm install
fi
npx ng build --configuration production

echo "==> 2/3 Copying Angular build into Spring Boot static resources..."
rm -rf "$STATIC_DIR"
mkdir -p "$STATIC_DIR"
cp -r "$FRONTEND_DIR"/dist/frontend/browser/* "$STATIC_DIR"/

echo "==> 3/3 Building Spring Boot jar..."
cd "$BACKEND_DIR"
mvn -q clean package -DskipTests

echo ""
echo "Done! Run the site with:"
echo "  java -jar $BACKEND_DIR/target/wedding-invite.jar"
echo "Then open http://localhost:8080"
