Backtick path:

1. `src/device/devices.c:61` — `SDL_SCANCODE_GRAVE` → `KEY_GRAVE`
2. `src/input/input.c:168` — `actions.toggle_console = devices->pressed[KEY_GRAVE]` (the key → action hop; `toggle_console` is the `Actions` field at `src/game/state.h:106`)
3. `src/game/state.c:72-74` — the toggle itself:
   ```c
   if (actions->toggle_console && !typing) {
       state->console.on = !state->console.on;
   }
   ```
   with `typing` computed at `src/game/state.c:62` (`bool typing = state->console.field != CONSOLE_FIELD_NONE;`). `Console` is `state->console` (`src/game/state.h:75`).

State fields read on that path:
- `state->console.field` (state.c:62) — focused-text-field guard; if a field is being typed in, the toggle is suppressed.
- `state->console.on` (state.c:73) — read via `!state->console.on` before being flipped.

Note: `console_apply(state, actions)` runs immediately after the toggle (state.c:75) every frame, not just on backtick; it reads a much broader set (`state->console.menu/field/drag/scroll/folded/tab/paint/soldier/texts/examples/vectors`, `state->levels`, `state->paints`, `state->shifts`, `state->gore_off`, `state->effects_off`, `state->sight`, `state->palette`, `state->world`, `state->selected_squad`, `state->console.soldier`, `state->console.views`) — none of that is specific to the backtick press.
