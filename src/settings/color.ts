import { MODULE_ID } from "../config/constants";
import { sanitiseSettingString } from "../utils/settings";

export const COLOR = "color";
const DEFAULT_COLOR = "#ff0000";

export function registerColorSetting() {
	ColorPicker.register(
		MODULE_ID,
		COLOR,
		{
			name: "Vignette Color",
			hint: "The color of the background vignette",
			scope: "client",
			config: true,
			type: String,
			default: DEFAULT_COLOR,
		},
		{
			format: "hexa",
			alphaChannel: false,
		}
	);
}

export function getVignetteColor(): string {
	const value =
		game.settings?.storage.get("client")?.["aeris-damage-vignette.color"];

	return value ? sanitiseSettingString(value) : DEFAULT_COLOR;
}
