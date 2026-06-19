# Methodology

OpenRisk Lens is a neutral aggregation layer.

It records:

- which protocols are in scope;
- which independent risk feeds cover each protocol;
- whether coverage is complete, partial, absent, or not yet assessed;
- verbatim provider assessments;
- provenance for every imported claim.

It does not record:

- a composite project-generated score;
- investment recommendations;
- protocol rankings;
- inferred grades not present in the source feed.

## Correction Workflow

Corrections should include:

- the changed protocol/feed/data point;
- source link;
- reason for correction;
- whether the correction changes coverage state or only text/provenance.

Corrections should be reviewed in public pull requests.

