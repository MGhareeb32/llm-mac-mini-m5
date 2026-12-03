## Turn 1 final answer

So TEAM_COUNT = 2, SQUADS_PER_TEAM = 8, MAX_SQUADS = 16.

`sizeof(CommandBatch)` = 8 + 16 * 28 = 456 bytes. Perfect — fits on stack, no heap needed.

All checks pass. Here's the summary:

---

## Implementation Summary

### New files
**`src/network/input_order.h`** — Per-tick command struct for deterministic lockstep.

- `Command`: single squad order (move/engage/halt) — 28 bytes, no padding.
- `CommandBatch`: array of up to `MAX_SQUADS` (16) commands with a tick counter — 456 bytes, no padding.

**`src/network/input_order.c`** — Serialize, deserialize, apply.
- `command_batch_serialize`: `memcpy` of the full struct (456 bytes).
- `command_batch_deserialize`: reverse `memcpy`.
- `command_batch_apply`: iterates commands, skips invalid/out-of-range ones, applies `squad_move`/`squad_engage`/`squad_halt` to the World.

**`src/network/input_order_test.c`** — Two tests:
1. **Round-trip**: serialize/deserialize a batch, verify all fields match.
2. **Determinism**: two independent `State` structs initialized with 4 melee squads (2 blue, 2 red), run 600 ticks with the same engage commands applied each tick, verify `state_hash` matches at tick 600.

### Modified files
- **`build.sh`**: Added `network` to allowed folders, `NETWORK=()` array, `network` classification in `groups()`, added `"${NETWORK[@]}"` to `test_unit_native`.
- **`src/test_unit/test_unit.h`**: Added `void command_test_unit_all(void);`.
- **`src/test_unit/main.c`**: Added `command_test_unit_all();` call.

### Key design decisions
- **No heap allocation**: `CommandBatch` is a fixed-size stack struct (456 bytes).
- **Binary-compatible serialization**: all fields are 4-byte aligned, no padding. `memcpy` is sufficient — no hand-written serialization needed.
- **Determinism guaranteed**: existing `world_step()` is fully deterministic (PRNG uses tick/soldier/salt, no external state). Commands drive the same `squad_move`/`squad_engage` functions that the existing `state_apply` calls during combat.
- **Halt is no-op in the current implementation**: it's a placeholder for future use (used when a team has completed its orders).

