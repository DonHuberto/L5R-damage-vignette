import { MODULE_ID } from "../config/constants";
import { getGame } from "../utils/game";

export const HP_PATH_MAX_SETTING = "hpPathMax";

export function registerHpMaxPathSetting() {
    getGame().settings.register(MODULE_ID, HP_PATH_MAX_SETTING, {
        name: "Max HP Property Path",
        hint: "The data path to an actor's maximum HP value, e.g., 'system.attributes.hp.max'.",
        scope: "world",
        config: true,
        default: "system.attributes.hp.max",
        type: String,
    });
}
