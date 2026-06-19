# OpenRisk Lens

OpenRisk Lens is a neutral Ethereum DeFi risk-intelligence aggregator.

It shows what independent risk feeds say about major Ethereum DeFi protocols, side by side, without producing a new composite score.

## Status

Proposal prototype for the Ethereum Foundation ESP "Neutral DeFi Risk Intelligence Aggregator" RFP.

This repository is prepared locally and should not be published until the operator approves public release.

## Principles

- Neutral aggregation only.
- No project-generated risk score.
- Provider claims shown verbatim.
- Explicit coverage status for every protocol/feed pair.
- Public provenance and correction workflow.
- Ethereum mainnet first for v1.

## Local Demo

```bash
python3 -m http.server 8790
```

Open `http://127.0.0.1:8790`.

## Data Model

- `data/protocols.json`: protocol registry.
- `data/feeds.json`: risk feed registry.
- `data/coverage.json`: protocol/feed coverage state and verbatim notes.

Coverage states:

- `covered`
- `partial`
- `none`
- `unknown`

## Correction Workflow

Corrections should be submitted as pull requests with:

- affected protocol/feed/data point;
- source link;
- reason for correction;
- whether the correction changes coverage state, verbatim text, or provenance only.

## License

Planned license: GNU Affero General Public License v3.0 only.

Before public release, replace `LICENSE` with the full AGPL-3.0 license text and add SPDX headers where appropriate.

