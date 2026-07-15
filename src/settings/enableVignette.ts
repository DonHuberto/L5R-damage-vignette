import { MODULE_ID } from "../config/constants";
import { getGame } from "../utils/game";

export const ENABLED_VIGNETTE_SETTING = "enableVignette";

export function registerEnableVignetteSetting() {
	getGame().settings.register(MODULE_ID, ENABLED_VIGNETTE_SETTING, {
		name: "Enable resource vignettes",
		hint: "Show Strife, Fatigue, and Void Point changes beside tokens.",
		scope: "client",
		config: true,
		default: true,
		type: Boolean,
	});
}

export function isVignetteEnabled(): boolean {
	return Boolean(
		getGame().settings.get(MODULE_ID, ENABLED_VIGNETTE_SETTING)
	);
}
