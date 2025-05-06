import { registerColorSetting } from "./color";
import { registerEnableVignetteSetting } from "./enableVignette";
import { registerHpMaxPathSetting } from "./hpPathMaxSetting";
import { registerHpValuePathSetting } from "./hpPathValueSetting";
import { registerIntensitySetting } from "./intensity";
import { registerCharacterTokenSetting } from "./prioritiseCharacterToken";

export function registerSettings() {
    registerEnableVignetteSetting();
    registerColorSetting();
    registerIntensitySetting();
    registerHpValuePathSetting();
    registerHpMaxPathSetting();
    registerCharacterTokenSetting();
}
