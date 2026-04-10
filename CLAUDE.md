# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Crosstown is a multi-language monorepo for a real-time MTA transit app. It exposes live subway arrivals, delays, and station data to iOS and web clients.

## Stack

- **Runtime**: Bun (TypeScript services)
- **Backend language**: TypeScript
- **iOS**: Swift / SwiftUI
- **Database**: PostgreSQL with PostGIS extension
- **Monorepo tooling**: Turborepo (TS workspaces) + Justfile (polyglot task runner)
- **Observability**: OpenTelemetry (structured logging, metrics, traces — first-class concern)

## Repository Structure

```
/apps/poller        - TypeScript service: polls MTA GTFS-RT API on a loop, writes to Postgres
/apps/api           - TypeScript HTTP API server (Bun): serves transit data to clients
/apps/ios           - Swift/SwiftUI iOS app (Xcode project)
/apps/web           - Future web client (placeholder)
/packages/shared    - Shared TypeScript types, MTA API client, utilities
/infra              - Docker, docker-compose, infra config
/tools              - Scripts, codegen, OpenAPI tooling
```

## Common Commands

All tasks use the root `Justfile` as the universal entry point across languages:

```bash
just dev          # Start all services locally
just build        # Build all TS packages via Turborepo
just test         # Run all tests
just migrate      # Run database migrations
just build-ios    # Build the iOS app
```

Turborepo handles TS workspace tasks; `just` wraps everything including polyglot tasks (iOS, infra, DB).

## Architecture

### Data Flow

MTA provides two data sources:
- **Static GTFS**: station locations, stop IDs, route metadata — seeded into Postgres at setup time, used for geo queries (PostGIS `ST_DWithin` etc.)
- **Realtime GTFS-RT**: live arrivals, delays, vehicle positions, alerts — polled continuously by `apps/poller`

The **poller** and **API server** are separate long-running processes. The poller writes GTFS-RT data to Postgres; the API reads from Postgres to serve clients.

### TypeScript Workspace

`packages/shared` is consumed by both `apps/poller` and `apps/api` via Bun workspaces. Shared types, the MTA API client, and utilities live there.

### API Contract

The OpenAPI spec lives in `/tools` and is the authoritative contract between the API and clients. Type-safe clients are generated from it for both TypeScript and Swift — prefer codegen over hand-writing client types.

### Database

- Migrations are managed from day one (before schema complexity grows)
- PostGIS is required for station geo queries

## Key Conventions

- The `Justfile` at the root is the single entry point for all dev tasks — add new tasks there rather than raw npm/bun scripts when the task needs to work across languages or be discoverable
- OpenTelemetry instrumentation should be added alongside new services/routes, not retrofitted later
- Migration files should be committed and never edited after they've been applied
