## ADDED Requirements

### Requirement: WL-N01 Integrated accessible navigation
The site SHALL expose Writing and Lab with correct section-current state and return paths. Mobile menu SHALL close on route changes and Escape SHALL return focus to Menu. Source OP-01; D07.

#### Scenario: WL-N01A Mobile and detail navigation
- **WHEN** a visitor uses a keyboard or mobile menu to visit a new route and its details
- **THEN** the intended route opens, the current section is marked, route changes close the menu, and Escape closes it with Menu focused

### Requirement: WL-N02 Preserve profile and brand
The site SHALL preserve the full-stack product positioning, approved résumé availability contract, real empty Projects and all existing pages, while applying the Futuristic AI theme and controlled motion to new surfaces. Source OP-13; D07/D08.

#### Scenario: WL-N02A Original journeys
- **WHEN** old pages are visited or the résumé contract is tested
- **THEN** Home/About/Projects/Contact/Brand remain accessible, valid résumé enables native download, missing résumé retains About fallback, and no false personal content appears

### Requirement: WL-N03 Safe local and responsive experience
The implementation SHALL keep inputs/state local, use safe text rendering, add no accounts/uploads/analytics/external business requests, provide keyboard-named controls/text state, and avoid page-level overflow at320/375/768/1440 CSS pixels. Shared movement SHALL respect reduced motion. Source OP-14; D02/D07/D08.

#### Scenario: WL-N03A Responsive keyboard experience
- **WHEN** pages are viewed at the target widths or operated by keyboard/reduced-motion visitors
- **THEN** core controls are operable with visible focus, state is understandable without color, code overflow stays local and shared motion respects the preference

#### Scenario: WL-N03B No data side effects
- **WHEN** search or experiments are used
- **THEN** no user data is persisted or sent to an external service and displayed inputs do not execute
