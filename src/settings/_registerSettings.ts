import { registerColorSetting } from "./color";
import { registerEnableVignetteSetting } from "./enableVignette";
import { registerIntensitySetting } from "./intensity";

export function registerSettings() {
	registerEnableVignetteSetting();
	registerColorSetting();
	registerIntensitySetting();
}
