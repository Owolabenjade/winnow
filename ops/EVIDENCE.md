# EVIDENCE

Each entry records a check that actually ran. If it did not run, it is not evidence: write it as a proposed check in ISSUES instead.

Format (copy for each entry, numbering upward):

    ## E-001: <what was checked>
    Date (UTC): 2026-01-01T12:00Z
    Commit: abc1234
    Environment: OS, browser or device, network, chain or model and version
    Method: exact command, steps or URL
    Result: what you observed: output, numbers, links, screenshot path
    Label: OBSERVED or DERIVED
    Limits: what this does not show

## Entries

## E-001: Celo x402 facilitator is live and lists USD₮ on Celo mainnet
Date (UTC): 2026-12-02T10:05Z (approximate)
Commit: none (before the first commit)
Environment: Windows 11, curl in Git Bash, public internet
Method: `curl -s https://api.x402.celo.org/supported`
Result: x402Version 2, scheme exact, network eip155:42220. supportedAssets include USDC 0xcebA9300f2b948710d2653dD7B07f33A8B32118C, USDT 0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e and USAT 0xD2ab3C9A02DBBAB236BfEC45D1d755DF4267F771, all assetTransferMethod eip3009, plus wARS (output read to 900 characters)
Label: OBSERVED
Limits: no payment was settled; the seller-side package is not chosen

## E-002: Self Agent ID registry contract is deployed on Celo mainnet
Date (UTC): 2026-12-02T10:05Z (approximate)
Commit: none (before the first commit)
Environment: Windows 11, curl to https://forno.celo.org
Method: JSON-RPC `eth_getCode` for 0xaC3DF9ABf80d0F5c020C06B04Cced27763355944 at latest
Result: 135 bytes of runtime code
Label: OBSERVED
Limits: the small size suggests a proxy (INFERRED); no verifier call ran and no agent was looked up

## E-003: @selfxyz/agent-sdk version on npm
Date (UTC): 2026-12-02T10:05Z (approximate)
Commit: none (before the first commit)
Environment: Windows 11, npm on Node 22
Method: `npm view @selfxyz/agent-sdk version time.modified`
Result: version 0.3.1, time.modified 2026-11-30T13:31:00.359Z
Label: OBSERVED
Limits: not installed or run

## E-004: Loops House entry attribution tag is issued
Date (UTC): 2026-12-02T11:20Z (approximate)
Commit: 05aa140
Environment: the human's Chrome, signed in to Loops House
Method: Event page, Enter Hackathon Space, then the "Celo · Add wallet" panel on the playground
Result: "Required for this event · Celo mainnet · your entry" shows the tag celo_544a8f82d6ed; the panel also asks for the agent wallet ("Keep the same one for the whole event: your score is tied to it"), not yet saved
Label: OBSERVED
Limits: the tag has not been used in a transaction or checked with verifyTx
