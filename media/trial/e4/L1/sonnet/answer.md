## Turn 1 final answer

I renamed `skid_speed` to `reel_speed` and the setting row to "Reel speed". `RULES_REEL_SPEED` is still 0.5. I couldn't build or run anything, so `./build.sh` and the unit tests have not been run.

The rename covers:
- **`src/state/state.h`:** the `RULES_REEL_SPEED` define, the `SETTING_REEL_SPEED` enum entry and the `reel_speed` field.
- **`src/state/world.c`:** the default, the three slide/skid comparisons, the min and max tables (0.1 and 10), and the setting getter and setter.
- **`src/rendering/hud.c`:** the Combat tab label. The tooltip text is unchanged.
- **`src/test/test.c`:** the two test checks that read the field.

A repo-wide search for `skid.?speed` (any case) now finds nothing. The `skidding` field and `soldier->skidding` references are untouched, since you only asked to rename the speed.

