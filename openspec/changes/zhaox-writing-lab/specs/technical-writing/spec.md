## ADDED Requirements

### Requirement: WL-W01 Published article discovery
The site SHALL list only validated published articles at /writing, showing title, summary, topics and publication date, ordered by date descending then slug ascending. Source OP-02, AC-02; D01/D03.

#### Scenario: WL-W01A Mixed catalogue
- **WHEN** the catalogue contains published articles on different or equal dates and drafts
- **THEN** only published summaries appear, in deterministic date/slug order; no body or draft data is passed to the index client

#### Scenario: WL-W01B Empty initial catalogue
- **WHEN** no articles are published
- **THEN** Writing displays a truthful empty state with a working About or Lab link and no invented articles

### Requirement: WL-W02 Literal search and topic intersection
The site SHALL match trimmed, case-insensitive query text against titles, summaries and topics using literal inclusion, AND an exact selected topic. It SHALL display result count, distinguish no-match from an empty catalogue, and clear both controls with Clear filters. State is page-local. Source OP-03/04, AC-03/04; D04.

#### Scenario: WL-W02A Matching and clear
- **WHEN** a visitor combines a query with one topic, then clears filters
- **THEN** intersection results and count are correct, and clearing restores every published summary

#### Scenario: WL-W02B Blank and special input
- **WHEN** the query is whitespace, punctuation, mixed case or an unmatched phrase
- **THEN** whitespace means all query matches, punctuation is literal, case is ignored, and no matches show a recoverable no-results state

### Requirement: WL-W03 Safe article reading
The site SHALL render public metadata, safe paragraph/list/code blocks, a working return link and a TOC whose links resolve to unique stable section IDs. Code whitespace is preserved and overflow is local. Source OP-05, AC-05; D02.

#### Scenario: WL-W03A Published article and anchors
- **WHEN** a validated published fixture is rendered and a TOC link is followed
- **THEN** title/date/topics and every section are present, target IDs match hrefs, and the return link points to Writing

#### Scenario: WL-W03B Unsafe-looking content
- **WHEN** an article contains literal HTML or script-like text in paragraph, list or code
- **THEN** it is escaped text rather than executed markup, with code whitespace retained

### Requirement: WL-W04 Publication and validation boundary
The site SHALL reject malformed content, duplicate or invalid slugs/section IDs, invalid dates and missing required values. Draft and unknown article routes SHALL return 404 without leaking draft data. New published entries SHALL preserve old URLs; withdrawn entries SHALL cease rendering after rebuild. Source OP-06, AC-06; D01–03/CTR-WL.

#### Scenario: WL-W04A Draft and unknown access
- **WHEN** a draft slug or unrecognized slug is requested
- **THEN** the response is 404 and neither the public payload nor client bundle contains draft text

#### Scenario: WL-W04B Invalid catalogue
- **WHEN** a catalogue contains duplicate IDs, invalid date or missing required content
- **THEN** validation rejects the catalogue rather than generating a broken route

#### Scenario: WL-W04C Add and withdraw
- **WHEN** a valid article is added or a published article becomes draft and the catalogue is rebuilt
- **THEN** the new article is discoverable, untouched slugs/section IDs remain stable, and a withdrawn article is absent from public selection
