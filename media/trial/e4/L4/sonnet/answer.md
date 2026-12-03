## Turn 1 final answer

Step 1 is written, but I couldn't build or run anything here (no shell tool). Nothing has been compiled or tested, and `./build.sh` hasn't been run, so there is no getbb link or screen links.

## Plan: deterministic lockstep on `state_hash`

1. **Commands (done).**
   - `Command` is a fixed 28-byte, padding-free struct holding the tick, team, kind, squad, enemy and a fixed-point ground target.
   - Each team's last applied command is stored in `State.commands[TEAM_COUNT]`.
   - `command_step()` applies one command per team, then runs `world_step`.
   - The test checks that two sims fed the same commands keep identical hashes.
2. **Tick schedule.**
   - Every tick needs one command from each team, with `COMMAND_NONE` as the idle value, because lockstep stalls without both.
   - Add an input delay of N ticks, and a ring buffer of `Command[TEAM_COUNT]` for pending ticks.
   - The sim only advances a tick once both commands for it are present.
   - Both are fixed-size arrays, no heap.
3. **Transport.** Send datagrams carrying `{tick, 28-byte command}` plus redundant resend of unacked ticks. This goes in a new platform file under `device/` (the SDL/network layer, which only `device/` may include).
4. **Desync check.** Every K ticks each peer sends `{tick, state_hash}`. A mismatch stops the match and shows it in the console. The hash covers the whole `State`, so this is already a full replica check.
5. **Deployment commands.** Add place, remove and ready commands. Each peer applies them to its own team only, and the start-combat toggle becomes a command that needs both teams ready.
6. **Local play.** Route local input through `Command` too, so the solo path and the network path are the same sim path.

## What changed

- **`src/command/command.h`, `command.c` (new):**
  - `command_fix`, `command_write`, `command_read`, `command_order`, `command_apply`, `command_step`.
  - Serialization is explicit little-endian.
  - `command_read` rejects a bad team, kind, squad or enemy.
  - `command_apply` ignores orders for a squad the sender doesn't own, orders for unknown squads, and any order outside combat. These are deterministic no-ops, so a cheating peer can't desync anyone.
- **`src/game/state.h`:** `State` gains `Command commands[TEAM_COUNT]`.
- **`src/game/state.c`:** the combat move/engage block now calls `command_order()`, so local input and commands share one code path. This is meant to keep behavior the same.
- **`src/command/command_test_unit.c` (new), wired into `test_unit.h` and `main.c`:**
  - **Wire format:** a round trip is checked byte for byte, and each rejection case is checked.
  - **Foreign squad:** a red command targeting a blue squad leaves the world unchanged.
  - **Lockstep:** sim A gets the commands directly, and sim B gets them after a write/read round trip. Both run 600 ticks with a mix of ground-move and engage orders. `state_hash` is compared every 10 ticks and at the end.
  - **Divergence control:** a third sim with shifted targets must end with a different world hash. This confirms the commands actually change the sim.

## Risks

- `state_hash` hashes `sizeof(State)`, which grew by 56 bytes. The state hash printed in `build/test_unit/native.txt` will change even though behavior doesn't. The new bytes are not a gameplay change.
- `-Wpadded` applies to the test_unit build. I assumed `State` has no tail padding after adding 56 bytes (a multiple of 8). I did not check this.
- The lockstep test compares hashes every 10 ticks, not every tick. Each hash covers about 1 MB because of `Ground`, and I couldn't time it.

Run `./build.sh` before relying on any of this.

