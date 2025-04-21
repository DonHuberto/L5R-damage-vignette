import { MODULE_ID } from "../config/constants";
import { getGame } from "../utils/game";

export const ENABLED_VIGNETTE_SETTING = "enableVignette";

export function registerEnableVignetteSetting() {
	getGame().settings.register(MODULE_ID, ENABLED_VIGNETTE_SETTING, {
		name: "Enable vignette",
		hint: "Enables the damage vignette",
		scope: "client",
		config: true,
		default: true,
		type: Boolean,
	});
}

export function isVignetteEnabled(): boolean {
	const value =
		game.settings?.storage.get("client")?.[
			"aeris-damage-vignette.enableVignette"
		];
	return value !== "false";
}
