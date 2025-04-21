import { MODULE_ID } from "../config/constants";
import { getGame } from "../utils/game";

export const INTENSITY = "intensity";
const DEFAULT_INTENSITY = 0.4;

export function registerIntensitySetting() {
	getGame().settings.register(MODULE_ID, INTENSITY, {
		name: "Vignette Intensity",
		hint: "The intensity of the background vignette",
		scope: "client",
		config: true,
		type: Number,
		default: DEFAULT_INTENSITY,
	});
}

export function getVignetteIntensity(): number {
	const value =
		game.settings?.storage.get("client")?.[
			"aeris-damage-vignette.intensity"
		] ?? DEFAULT_INTENSITY;
	return Number(value);
}
