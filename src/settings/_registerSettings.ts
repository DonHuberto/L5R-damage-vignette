import { registerEnableVignetteSetting } from "./enableVignette";
import { registerAppearanceSettings } from "./appearance";
import { registerTimingSettings } from "./timing";

export function registerSettings() {
    registerEnableVignetteSetting();
    registerAppearanceSettings();
    registerTimingSettings();
}
