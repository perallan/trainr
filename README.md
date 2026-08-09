# Trainr

A modern training analytics application for endurance athletes.

> Status: v0.2.0 (Persistent Activity Library)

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
- Keep persistence, state management and presentation responsibilities clearly separated.

## Current Scope

Current version includes:

- React and TypeScript application foundation
- React Router based application structure
- Zustand application state
- Persistent user settings with Zustand persist
- FIT file import
- FIT parsing using the Garmin FIT SDK
- Normalized activity data model
- Persistent activity storage using IndexedDB
- Multiple imported activities
- Activity library
- Activity selection and reopening after refresh
- Duplicate activity detection
- Activity deletion
- Activity summary dashboard
- Interactive synchronized charts
- Selected interval analysis
- GPS route map
- Selected route highlighting
- Chart-to-map hover synchronization
- Interactive map metrics tooltip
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
  - FTP reference line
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
- Persistent FTP setting
- Persistent maximum heart rate setting
- Unit and domain tests
- Production build verification

## Not Yet Implemented

- Activity detail routes
- Activity naming and metadata editing
- Activity sorting and filtering
- Activity search
- Multiple activity comparison
- Personal records across activities
- Long-term training load
- Training history trends
- Advanced route analysis
- Cloud synchronization
- User accounts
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

### Rule #5

> State management is not persistence.

Zustand manages live application state. IndexedDB stores persistent activity data. These responsibilities should remain separate.

## Architecture

Trainr currently uses a small layered architecture:

```text
FIT file
   ↓
Garmin FIT parser
   ↓
Normalized activity model
   ↓
Domain analysis functions
   ↓
IndexedDB persistence
   ↓
Zustand application state
   ↓
React components
   ↓
Interactive dashboard
