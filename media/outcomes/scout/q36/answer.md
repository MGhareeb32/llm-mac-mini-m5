Full picture assembled. Here's the trace:

## Backtick → Console Open: Call Chain

**Key mapping** — `src/input/input.c:168`:
```c
.toggle_console = devices->pressed[KEY_GRAVE],
```
`KEY_GRAVE` (the backtick `` ` `` key) is read from `devices->pressed[]` and stored in the `Actions` struct's `toggle_console` field.

**Toggle point** — `src/game/state.c:72`:
```c
if (actions->toggle_console && !typing) {
    state->console.on = !state->console.on;
}
```
This reads:
| Field | File:Line |
|---|---|
| `actions->toggle_console` | `src/input/input.c:168` |
| `state->console.field` (for `typing` check) | `src/game/state.c:70` |
| `state->console.on` | `src/game/state.c:73` |

After the toggle, `console_apply(state, actions)` is called at `src/game/state.c:75`, which reads many more console state fields depending on the `ConsolePress` content (tab selection, view toggling, knob manipulation, etc.).

## Console State Fields Read by the Console-Open Code Path

From `src/console/console.h:97-111` (the `Console` struct), the fields accessed during the console-open/close path:

| Field | Type | Where read |
|---|---|---|
| `console.field` | `uint32_t` | `src/game/state.c:70` — guards typing mode; if non-zero, `toggle_console` is ignored |
| `console.on` | `uint32_t` | `src/game/state.c:73` — toggled `!state->console.on` |
| `console.views` | `uint32_t` | `src/console/console.c:395` — `console_view()` checks `console->on && (console->views & (1u << view))` |
| `console.tab` | `uint32_t` | `src/console/console.c:329` — set via `CONSOLE_PRESS_TAB` |
| `console.folded` | `uint32_t` | `src/console/console.c:339` — toggled via `CONSOLE_PRESS_SECTION` |
| `console.scroll` | `float` | `src/console/console.c:333` — accumulates from `actions->console_scroll` |
| `console.paint` | `uint32_t` | `src/console/console.c:323` — set via `CONSOLE_PRESS_PAINT` |
| `console.soldier` | `uint32_t` | `src/console/console.c:368` — set via `CONSOLE_PRESS_SOLDIER` |
| `console.menu` | `uint32_t` | `src/console/console.c:307,310` — set/cleared via `CONSOLE_PRESS_MENU` or click |
| `console.drag` | `ConsolePress` | `src/console/console.c:314,318` — set/cleared via press mode |
| `console.texts[]` | `ConsoleText[]` | `src/console/console.c:316` — text written when `field != CONSOLE_FIELD_NONE` |
| `console.examples[]` | `float[]` | `src/console/console.c:355` — set via `CONSOLE_PRESS_EXAMPLE` |
| `console.vectors[]` | `HMM_Vec3[]` | `src/console/console.c:359` — set via `CONSOLE_PRESS_VECTOR` |

From the outer `State` struct (`src/game/state.h:63-85`), additional fields read during the same `state_apply` call (lines 70–75):

| Field | Type | Where read |
|---|---|---|
| `state.console.field` | `uint32_t` | `state.c:70` — typing guard |
| `state.console.on` | `uint32_t` | `state.c:73` — the toggle target |
| `state.console` (full) | `Console` | `state.c:75` — passed to `console_apply` |
| `state.phase` | `uint32_t` | `state.c:85` — checked for combat toggle (post-console) |
| `state.palette` | `uint32_t` | `state.c:78` — checked for next_palette action (post-console) |

The minimal set strictly required for **opening the console via backtick** is:
- `state.console.field` (determines whether the toggle is suppressed by typing mode)
- `state.console.on` (the field that gets inverted)
