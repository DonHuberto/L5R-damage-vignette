import { MODULE_ID } from "../config/constants";
import { getGame } from "../utils/game";

export const HP_PATH_VALUE_SETTING = "hpPathValue";

export function registerHpValuePathSetting() {
    getGame().settings.register(MODULE_ID, HP_PATH_VALUE_SETTING, {
        name: "HP Property Path",
        hint: "The data path to an actor's current HP value, e.g., 'system.attributes.hp.value'.",
        scope: "world",
        config: true,
        default: "system.attributes.hp.value",
        type: String,
    });
}
