export const MODULE_ID = "l5r-damage-vignette";

export const RESOURCE_PATHS = {
	strife: "system.strife.value",
	fatigue: "system.fatigue.value",
	void: "system.void_points.value",
} as const;

export const RESOURCE_ORDER = ["strife", "fatigue", "void"] as const;

export type ResourceType = (typeof RESOURCE_ORDER)[number];
