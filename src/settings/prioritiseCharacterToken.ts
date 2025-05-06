import { MODULE_ID } from "../config/constants";

export const PRIORITISE_CHARACTER_SETTING = "prioritiseCharacterToken";

export function registerCharacterTokenSetting() {
    game.settings?.register(MODULE_ID, PRIORITISE_CHARACTER_SETTING, {
        name: "Prioritise character token",
        hint: "When several tokens are controlled, prioritise your character (selected in User Settings) in having their vignette shown.",
        scope: "client",
        config: true,
        type: Boolean,
        default: true,
    });
}
