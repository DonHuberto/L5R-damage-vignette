import { MODULE_ID } from "../config/constants";
import { getGame } from "../utils/game";

export const STATUS_DELAY_SETTING = "statusDelay";
export const STACK_DELAY_SETTING = "stackDelay";
export const DURATION_SETTING = "duration";

type TimingSetting =
	| typeof STATUS_DELAY_SETTING
	| typeof STACK_DELAY_SETTING
	| typeof DURATION_SETTING;

const DEFAULT_STATUS_DELAY = 450;
const DEFAULT_STACK_DELAY = 300;
const DEFAULT_DURATION = 1800;

export function registerTimingSettings() {
	registerRange(
		STATUS_DELAY_SETTING,
		"Status-effect safety delay",
		"Wait before showing resource changes so Foundry status text such as +Compromised can appear first.",
		DEFAULT_STATUS_DELAY,
		0,
		1500,
		50
	);
	registerRange(
		STACK_DELAY_SETTING,
		"Delay between resource changes",
		"Delay between simultaneous Strife, Fatigue, and Void Point notifications.",
		DEFAULT_STACK_DELAY,
		0,
		1000,
		50
	);
	registerRange(
		DURATION_SETTING,
		"Vignette duration",
		"How long each resource notification remains visible.",
		DEFAULT_DURATION,
		800,
		4000,
		100
	);
}

function registerRange(
	key: TimingSetting,
	name: string,
	hint: string,
	defaultValue: number,
	min: number,
	max: number,
	step: number
) {
	getGame().settings.register(MODULE_ID, key, {
		name,
		hint,
		scope: "client",
		config: true,
		default: defaultValue,
		type: Number,
		range: { min, max, step },
	});
}

function getNumberSetting(key: TimingSetting, fallback: number): number {
	const value = Number(getGame().settings.get(MODULE_ID, key));
	return Number.isFinite(value) ? value : fallback;
}

export const getStatusDelay = () =>
	getNumberSetting(STATUS_DELAY_SETTING, DEFAULT_STATUS_DELAY);
export const getStackDelay = () =>
	getNumberSetting(STACK_DELAY_SETTING, DEFAULT_STACK_DELAY);
export const getVignetteDuration = () =>
	getNumberSetting(DURATION_SETTING, DEFAULT_DURATION);
