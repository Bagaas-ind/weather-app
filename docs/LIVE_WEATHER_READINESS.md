# Live weather integration readiness

Before connecting a live weather provider:

- [ ] Select a provider and review its pricing, rate limits, attribution, and caching terms.
- [ ] Define supported location search and disambiguation behavior.
- [ ] Normalize temperature, wind speed, precipitation, and time-zone units.
- [ ] Show the observation or forecast update time.
- [ ] Handle unknown locations, provider timeouts, rate limits, and malformed responses.
- [ ] Distinguish missing data from a genuine zero value.
- [ ] Avoid displaying stale cached conditions as current without a timestamp.
- [ ] Keep secret API keys out of client-side bundles.
- [ ] Add tests for provider errors and unit conversion.
- [ ] Update the UI and README so demo and live data are never confused.
