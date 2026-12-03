## Turn 1 final answer

I wrote the plan and implemented step 1. Nothing has been built or run: this harness has no shell, so `./build.sh` and the new unit test have not run.

## Lockstep plan

1. **Commands (done, below).** Each tick's input from both players is a `Turn` stored in `State`. It has a fixed wire format, and `command_step` applies it, then steps the world.
2. **Local input becomes commands, and the hash is split.** The parts of `state_apply` that change the world (place, remove, drag, start, move, engage) will create `Command`s instead of changing `World` directly. The tick loop will call `command_step`, so single player becomes lockstep with zero input delay.
   - **Hash risk:** `state_hash` hashes the whole `State`, including camera, console and hover. Those are different on each player's machine, so the two hashes would never match. Step 2 adds `state_sim_hash`, covering only `world`, `phase`, `deployment` and `turn`. The local UI fields can't be in it.
3. **Scheduler.** Fixed ring buffer `Turn ring[PLAYER_COUNT][TURN_RING]`, with an input delay of D ticks (D=3 is 150 ms). Inputs gathered during tick T go out tagged as T+D. The sim runs tick T only once both players' turns for T have arrived. The two are merged in player order, so they always apply in the same order. Ticks are driven by turns arriving, not by accumulated `dt`.
4. **Desync check.** Each packet carries `state_sim_hash` for tick T−D. On a mismatch the game stops and dumps the state. The existing native-vs-wasm `test_unit` comparison already guards determinism across platforms (`-ffp-contract=off`, core-math). The connection handshake should also compare build hashes.
5. **Transport (`device/`).** UDP on native builds. Browsers can't use UDP, so web needs a WebSocket relay or WebRTC. Each packet resends the last N unacknowledged turns. A console row handles host/join.
6. **Rules per team.** Make `deployment_spot` and the budget per team (mirrored halves; the code currently assumes blue). Combat starts only after both players send a ready signal. Console `world_set` edits either become commands or are disabled online.

## Step 1: what changed
- **`src/command/command.h`**
  - `Command` is 8 × u32 with no padding: `order, player, squad, target, ability, pos`.
  - `Turn` holds `{tick, count, commands[TURN_COMMANDS=8]}`.
  - `Order` has NONE, PLACE, REMOVE, START, MOVE and ENGAGE.
- **`src/command/command.c`**
  - **Wire format:** `command_write` and `command_read` use explicit little-endian u32 words, floats sent as their raw bits. Size is `8 + count*32` bytes, at most 264. All storage is fixed-size; nothing uses the heap.
  - **Read validation:** rejects a short or mismatched size, `count > 8`, an unknown order or player, and non-finite `pos`. The output is changed only on success, and unused slots are zeroed so the hash matches.
  - **`command_step`:**
    - Applies the commands, then `world_step` and `deployment_score`, then resets `turn` to `{tick+1}`.
    - Player 0 controls blue and player 1 red. A command for a squad the player doesn't own, or in the wrong phase, is ignored.
    - START needs both teams to have squads.
- **`src/game/state.h`:** `State` gains `Turn turn` after `deployment`.
- **`src/command/command_test_unit.c`**, registered in `test_unit.h` and `main.c`. It has two tests:
  - **Lockstep:**
    - **Script:** three sims run 600 ticks: placements, one valid and one cross-team remove, start, then a move and two engages every 60 ticks.
    - **Paths:** `remote` gets each turn after a write→read round trip. Its hash must equal `local`'s on every tick, and the decoded turn must be byte-identical to the one sent.
    - **Guards:** two checks stop the test passing when commands do nothing. A third sim, with one move target shifted by 0.5, must end with a different hash. Soldiers must have died during combat.
  - **Reject:** a full turn refuses a 9th command, and truncated, oversized, too-high count, bad order, bad player and NaN position inputs are all refused without changing the output.

## Risks
- **Hash in `build/test_unit/native.txt` will change.** `State` now has 264 more bytes, which changes the FNV result. This is a layout change, not a behaviour change; normal play leaves `turn` all zero.
- **Unchecked assumption:** the "soldiers died" check assumes 580 ticks of combat at the scripted positions produces deaths. If it fails, look there first.
- **Duplicated logic:** the move and engage handling copies `state_apply`. Step 2 removes the copy.
- **C version:** the new files use only C99 features, but the project builds with `-std=c11`, and HandmadeMath's anonymous unions need C11 anyway.

**Still to run:** `./build.sh test_unit`, then bare `./build.sh`. No getbb link or screen images, since nothing was built and no visible screen changed.

