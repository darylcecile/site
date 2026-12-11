## Repeatable checks

- `groundwork verify content-no-secrets` compiles local content with the token unset and dotenv loading disabled.
- `groundwork verify kato-examples` exercises the reference parser and its bounded display/diagnostic adapter, including malformed and expanding inputs.
- `groundwork verify binzo-examples` checks release matching and command planning against recorded upstream releases.
- `groundwork verify groundwork-example` checks that the displayed example files, recorded input hashes and downloadable ZIP agree. It checks asset consistency; use the recorded CLI observations and the runnable example to inspect behavior.
- `groundwork verify worker-build typecheck worker-dry-run` builds native Cloudflare output, checks application/binding types, and validates the upload configuration. It does not deploy.
- Plans live under `.groundwork/plans/`; pass a plan to `groundwork verify --plan <file>` when tracking a multi-part task. A build result does not prove an interactive behavior.
- Use `groundwork view guide` and `groundwork map product-hosts` to discover the product journeys below. Keep runtime screenshots, request receipts and demo outputs in the active run evidence directory or ignored `.groundwork/tmp/`.

