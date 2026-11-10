## ADDED Requirements

### Requirement: WL-L01 Discover real local experiments
The site SHALL expose Signal field and System sketch at /lab and their stable detail paths, describe their purpose and local nature, provide return links, and return 404 for unknown experiments. Source OP-07; D01.

#### Scenario: WL-L01A Browse and invalid route
- **WHEN** a visitor opens either experiment or an unknown slug
- **THEN** supported demos operate with descriptions and a return link, while unknown paths return 404

### Requirement: WL-L02 Bounded signal controls
Signal field SHALL start static at 24 columns ×16 rows, speed 0.6 and Mixed palette. It SHALL support density12–48, speed0.25–1.5, Violet/Cyan/Mixed, visible values and static redraw. Numeric inputs are clamped; non-finite values use defaults. Drawing DPR SHALL be at most2. Source OP-08; D05.

#### Scenario: WL-L02A Adjust and bound
- **WHEN** controls change while static, including boundary/invalid numeric values
- **THEN** the frame updates without continuous motion, effective values stay in range, and there are at most768 points with DPR at most2

### Requirement: WL-L03 Explicit playback and reset
Signal field SHALL only start on Play, pause at current phase, resume from that phase, and Reset to default settings/phase0/paused. Unavailable canvas SHALL show explanatory fallback and retain navigation without loops. Source OP-09; D05.

#### Scenario: WL-L03A Play pause resume reset
- **WHEN** a visitor plays, pauses, resumes and resets
- **THEN** running state and controls agree, pause preserves phase, resume continues it and reset restores defaults with no active loop

#### Scenario: WL-L03B No drawing support
- **WHEN** canvas has no usable drawing context
- **THEN** a clear fallback appears, no animation starts, and the visitor can return to Lab

### Requirement: WL-L04 Motion lifecycle
Reduced-motion preference SHALL stop and prevent continuous playback with an explanation while allowing static controls. Hidden pages SHALL pause; return requires manual Play. Unmount SHALL release loops/listeners/observers, and repeated Play SHALL never create concurrent loops. Source OP-10; D05/D07.

#### Scenario: WL-L04A Preference and hidden page
- **WHEN** reduced motion becomes active or the running page becomes hidden
- **THEN** animation stops; reduced motion prevents Play, and becoming visible does not resume without visitor action

#### Scenario: WL-L04B Repeat and leave
- **WHEN** Play is repeatedly activated or a visitor navigates away
- **THEN** at most one loop exists while running, and none remains after unmount

### Requirement: WL-L05 Deterministic system steps
System sketch SHALL start hit/idle. Run activates Browser, Next advances exactly one step. Hit path is Browser→API→Cache→API→Browser; miss path is Browser→API→Cache→Database→Cache→API→Browser. Text trace and active node SHALL agree; completion cannot overrun. Source OP-11; D06.

#### Scenario: WL-L05A Both complete paths
- **WHEN** either mode is run through every Next action
- **THEN** the ordered trace follows exactly its prescribed path, current node agrees at every step and completed Next is disabled/no-op

### Requirement: WL-L06 Mode locking and reset
Running mode changes SHALL be disabled/no-op. In idle/completed states a changed mode clears the trace. Completed rerun SHALL replace the trace. Reset SHALL restore hit/idle/empty trace from any state. No actual requests/storage/timing metrics SHALL be produced. Source OP-12; D06/D08.

#### Scenario: WL-L06A Lock switch rerun reset
- **WHEN** mode change is attempted mid-run, changed after completion, rerun, or reset from any state
- **THEN** locking, clearing, replacing and defaults follow the stated contract without network or persistence
