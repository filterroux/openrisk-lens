# Correction Workflow

OpenRisk Lens is designed to be community-correctable.

## Submission Requirements

Every correction should include:

- protocol id;
- feed id;
- field changed;
- source URL;
- reason for the correction;
- whether it changes coverage state or only metadata/provenance.

## Review Rules

- Prefer primary sources from the feed provider or protocol.
- Preserve provider language verbatim.
- Do not convert provider claims into OpenRisk-generated scores.
- If two sources conflict, record the conflict and provenance instead of resolving it editorially.

## Merge Criteria

A correction can be merged when:

- the source is reachable;
- the data model validates;
- the change does not introduce a composite score;
- conflicts are disclosed rather than hidden.

