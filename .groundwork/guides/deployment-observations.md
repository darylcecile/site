## Deployment observations

The main-branch Actions workflow installs, checks the demo examples, builds, typechecks and deploys with native cf. Inspect the specific commit's successful run, then check the live URLs and Worker upload size. New domains are declared in `cloudflare.config.ts`; verify each host after deployment. A dry-run is configuration evidence, not proof of a live domain or functioning demo.
