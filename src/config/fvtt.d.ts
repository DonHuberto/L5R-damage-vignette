declare module "fvtt-types/configuration" {
    interface SettingConfig {
        "l5r-damage-vignette.enableVignette": boolean;
        "l5r-damage-vignette.positiveColor": string;
        "l5r-damage-vignette.negativeColor": string;
        "l5r-damage-vignette.strifeIcon": string;
        "l5r-damage-vignette.fatigueIcon": string;
        "l5r-damage-vignette.voidIcon": string;
        "l5r-damage-vignette.statusDelay": number;
        "l5r-damage-vignette.stackDelay": number;
        "l5r-damage-vignette.duration": number;
    }
    interface Storage {
        "l5r-damage-vignette.enableVignette": boolean;
        "l5r-damage-vignette.positiveColor": string;
        "l5r-damage-vignette.negativeColor": string;
        "l5r-damage-vignette.statusDelay": number;
        "l5r-damage-vignette.stackDelay": number;
        "l5r-damage-vignette.duration": number;
    }
    interface WorldSettings {
        "l5r-damage-vignette.strifeIcon": string;
        "l5r-damage-vignette.fatigueIcon": string;
        "l5r-damage-vignette.voidIcon": string;
    }
}
export {};
