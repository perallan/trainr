# Trainr

A modern training analytics application for endurance athletes.

> Status: v0.1.0 (Interactive Activity Analysis)

## Philosophy

Trainr is being built slowly and deliberately. The primary goal of the project is learning, experimentation and understanding the architectural decisions behind modern frontend applications.

Every feature should be small enough to be understood, discussed, tested and documented before moving forward.

## Project Goals

- Learn modern React and TypeScript patterns.
- Build a maintainable training analytics application.
- Understand every architectural decision.
- Prioritize simplicity over feature count.
- Prefer boring and well understood solutions.
- Build analysis features on tested domain logic.

## Current Scope

Current version includes:

- React and TypeScript application foundation
- React Router based application structure
- Zustand settings store with local persistence
- FIT file import
- FIT parsing using the Garmin FIT SDK
- Normalized activity data model
- Activity summary dashboard
- Interactive synchronized charts
- Selected interval analysis
- GPS route map
- Chart-to-map hover synchronization
- Power analysis
  - Average and maximum power
  - Normalized Power
  - Intensity Factor
  - Training Stress Score
  - Work in kJ
  - Power zones
  - Time in power zones
  - Best efforts
  - Power curve
- Heart rate analysis
  - Average and maximum heart rate
  - Heart rate zones
  - Time in heart rate zones
- Cadence analysis
  - Cadence chart
  - Cadence distribution
- Speed analysis
  - Speed chart
  - Speed distribution
- Elevation analysis
- Persistent FTP and maximum heart rate settings
- Unit and domain tests
- Production build verification

Not yet implemented:

- Persistent activity storage
- Activity history
- Multiple activity comparison
- Long-term training load
- Personal records across activities
- Advanced route analysis
- AI insights

## Project Rules

### Rule #1

> Make boring things first.

Build the smallest useful foundation before introducing additional complexity.

### Rule #2

> Green is a feature.

Builds, tests, structure and documentation are considered features.

### Rule #3

> Understanding before implementation.

No architectural decision should be introduced before it can be explained and justified.

### Rule #4

> Domain logic before UI.

Training calculations should be implemented and tested independently before being connected to presentation components.

## Architecture

Trainr currently follows a small layered structure:

```text
FIT file
   ↓
Garmin FIT parser
   ↓
Normalized activity model
   ↓
Domain analysis functions
   ↓
React components
   ↓
Interactive dashboard
