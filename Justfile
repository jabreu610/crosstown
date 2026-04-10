# Crosstown — root task runner
# Usage: just <task>

default:
    @just --list

# ── Local dev ──────────────────────────────────────────────────────────────────

# Start all TS services in watch mode
dev:
    bun run dev

# Start only the poller
dev-poller:
    bun run --filter @crosstown/poller dev

# Start only the API server
dev-api:
    bun run --filter @crosstown/api dev

# ── Build ──────────────────────────────────────────────────────────────────────

build:
    bun run build

# ── Database ───────────────────────────────────────────────────────────────────

# Start the local Postgres + PostGIS container
db-up:
    docker compose -f infra/docker-compose.yml up -d

# Stop the local Postgres container
db-down:
    docker compose -f infra/docker-compose.yml down

# Run pending migrations (placeholder — wire up your migration tool here)
migrate:
    @echo "TODO: run migrations"

# ── Checks ─────────────────────────────────────────────────────────────────────

test:
    bun run test

lint:
    bun run lint

typecheck:
    bun run typecheck

# ── iOS ────────────────────────────────────────────────────────────────────────

# Build the iOS app via xcodebuild (requires Xcode)
build-ios:
    xcodebuild -project apps/ios/Crosstown.xcodeproj -scheme Crosstown -configuration Debug build
