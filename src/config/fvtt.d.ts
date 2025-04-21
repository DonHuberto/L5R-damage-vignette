declare module "fvtt-types/configuration" {
	interface SettingConfig {
		"aeris-damage-vignette.enableVignette": boolean | undefined;
		"aeris-damage-vignette.intensity": number | undefined;
		"aeris-damage-vignette.color": string | undefined;
	}
	interface Storage {
		"aeris-damage-vignette.enableVignette": boolean | undefined;
		"aeris-damage-vignette.intensity": number | undefined;
		"aeris-damage-vignette.color": string | undefined;
	}
	interface WorldSettings {
		"aeris-damage-vignette.enableVignette": boolean | undefined;
		"aeris-damage-vignette.intensity": number | undefined;
		"aeris-damage-vignette.color": string | undefined;
	}
}
export {};
