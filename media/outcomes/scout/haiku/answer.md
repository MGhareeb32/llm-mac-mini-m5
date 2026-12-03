**Path:** backtick → `KEY_GRAVE` → `Actions.toggle_console` → `state_apply` flips `console.on`.

1. **Key mapping:** `src/device/devices.c:61` maps `SDL_SCANCODE_GRAVE` to `KEY_GRAVE`.
2. **Input:** `src/input/input.c:168` sets `.toggle_console = devices->pressed[KEY_GRAVE]`.
3. **State:** `src/game/state.c:72` does `if (actions->toggle_console && !typing) state->console.on = !state->console.on;`. The field is declared at `src/game/state.h:106`.

**State fields read on this path (`state_apply`, `src/game/state.c:59-73`):**
- `state->camera`: only as the camera pointer; not used by the toggle itself.
- `state->console.field`: read at `state.c:61` to compute `typing`. While typing (`field != CONSOLE_FIELD_NONE`), the toggle is ignored.
- `state->console.on`: read and written at `state.c:72-73`.

**Action fields read:** `actions->toggle_console` (`state.c:72`) and `actions->window`, `zoom`, `pan`, `drag`, `dt` on lines before it, which are unrelated to the toggle.

Not on this path: `console_apply(state, actions)` at `state.c:74` runs right after the toggle and reads more console state. I did not trace it.

No checks were run; this was a read-only investigation.
