declare module "fvtt-types/configuration" {
    interface SettingConfig {
        "aeris-damage-vignette.enableVignette": boolean | undefined;
        "aeris-damage-vignette.intensity": number | undefined;
        "aeris-damage-vignette.color": string | undefined;
        "aeris-damage-vignette.hpPathValue": string | undefined;
        "aeris-damage-vignette.hpPathMax": string | undefined;
        "aeris-damage-vignette.prioritiseCharacterToken": boolean;
    }
    interface Storage {
        "aeris-damage-vignette.enableVignette": boolean | undefined;
        "aeris-damage-vignette.intensity": number | undefined;
        "aeris-damage-vignette.color": string | undefined;
        "aeris-damage-vignette.hpPathValue": string | undefined;
        "aeris-damage-vignette.hpPathMax": string | undefined;
    }
    interface WorldSettings {
        "aeris-damage-vignette.enableVignette": boolean | undefined;
        "aeris-damage-vignette.intensity": number | undefined;
        "aeris-damage-vignette.color": string | undefined;
        "aeris-damage-vignette.hpPathValue": string | undefined;
        "aeris-damage-vignette.hpPathMax": string | undefined;
    }
}
export {};
