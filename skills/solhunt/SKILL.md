---
name: solhunt
description: "Find and recover SOL trapped in zero-balance token accounts. Revoke dangerous dApp approvals. Full wallet audit in one tool call — trustless, unsigned transactions only."
---

# SolHunt — Solana Wallet Recovery Intelligence

## When to Apply
- A Solana wallet has low health or lost SOL locked in closed token accounts
- An agent needs to audit a wallet's security posture (token approvals)
- Recoverable rent is sitting in zero-balance accounts (0.002039 SOL each)
- User wants a full wallet report before committing to recovery

## Trust Model — Why SolHunt Cannot Drain Your Wallet

1. **Unsigned transactions only** — SolHunt returns raw transaction bytes. The agent signs locally. SolHunt never sees the signed transaction.
2. **Instruction-level isolation** — Recovery transactions contain ONLY `CloseAccount` + 15% fee transfer. No generic transfers.
3. **Atomic bundling** — Fee and recovery are in the same transaction. Fee only paid on success.
4. **No persistent authority** — SolHunt never requests `Approve`, `Delegate`, or any persistent permission.

## Recovery Flow

```
1. get_wallet_report        ← Full wallet analysis (health score, recoverable SOL, fee preview)
2. build_recovery_transaction  ← Build unsigned tx bytes
3. Agent signs locally      ← User/agent provides the signature  
4. Agent submits to RPC     ← Any Solana RPC or bundle
```

## Security Audit Flow

```
1. scan_token_approvals     ← Find all dApp spending rights
2. build_revoke_transactions ← Build unsigned revocation txs
3. Agent signs locally
```

## Tool Reference

### get_wallet_report
Full wallet analysis. Always start here.

**Input:** `{ "wallet_address": "7nxJ...x8Lp" }`

**Output:** health score, grade, recoverable_sol, fee_sol (15%), net_recoverable_sol, worth_recovering (boolean)

**Decision:** If `worth_recovering` is true (net > 0.001 SOL), proceed to `build_recovery_transaction`.

---

### build_recovery_transaction
Build unsigned Solana transaction bytes to close zero-balance accounts and recover rent.

**Input:** `{ "wallet_address": "...", "destination_wallet": "...", "batch_number": 1 }`

**Output:** `{ "unsigned_transaction": "base64...", "expires_at": "..." }`

**⚠️ Critical:** Transactions expire in ~90 seconds. Sign and submit immediately.

---

### scan_token_approvals
Find all dApps with permission to move the wallet's tokens.

**Output:** approvals by risk level (HIGH/MEDIUM/LOW), exposed value, dApp list

**Decision:** Any HIGH risk approvals should be revoked before recovery.

---

### build_revoke_transactions
Build unsigned transaction to revoke dApp token approvals.

**Safety:** Revoking only removes permissions. It never moves funds.

---

## Fees

- **Scan / Report:** Free (10 calls/day free tier)
- **Recovery fee:** 15% of recovered SOL (only on success)
- **Revoke fee:** 0.001 SOL per transaction

## Failure Handling

| Failure | Mitigation |
|---------|------------|
| `INVALID_PARAMS` | Validate base58, 32-44 chars before calling |
| `WALLET_NOT_FOUND` | Wallet has no on-chain history |
| `RATE_LIMITED` (429) | Check `X-RateLimit-Reset`, retry after |
| Stale blockhash | Call `build_recovery_transaction` again for fresh bytes |
| Zero closeable accounts | Wallet is clean, no recovery needed |

---

## Catalog metadata
- Author: `solhunt`
- Repository: `https://github.com/shieldspprt/solhunt-recovery`
- Level: `intermediate`
- Tags: `solana`, `wallet`, `recovery`, `defi`, `security`, `agent`, `mcp`
- Links:
  - [MCP Server](https://solhunt.dev/.netlify/functions/mcp)
  - [Web App](https://solhunt.dev)
  - [GitHub](https://github.com/shieldspprt/solhunt-recovery)
  - [Docs](https://docs.solhunt.dev)
