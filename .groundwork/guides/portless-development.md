## Portless development

- Owner: `package.json`, `vite.config.ts` and the local-development helper/config documented in `README.md`.
- All eight named hosts should reach one Vite/Workers process, with the original public hostname available to SSR.
- Verify a Vite HMR WebSocket handshake on the product hosts, browser hydration and assets. The local proxy's existing unrelated routes must continue working.
- On shutdown, registrations owned by this dev process should be cleaned up. Direct development without Portless should still work for the apex.

