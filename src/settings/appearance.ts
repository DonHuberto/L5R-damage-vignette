import { MODULE_ID, ResourceType } from "../config/constants";
import { getGame } from "../utils/game";

export const POSITIVE_COLOR_SETTING = "positiveColor";
export const NEGATIVE_COLOR_SETTING = "negativeColor";

export const ICON_SETTINGS: Record<ResourceType, string> = {
	strife: "strifeIcon",
	fatigue: "fatigueIcon",
	void: "voidIcon",
};

const DEFAULT_POSITIVE_COLOR = "#54d17a";
const DEFAULT_NEGATIVE_COLOR = "#e05252";

const DEFAULT_ICONS: Record<ResourceType, string> = {
	strife: `modules/${MODULE_ID}/assets/icons/strife.svg`,
	fatigue: `modules/${MODULE_ID}/assets/icons/fatigue.svg`,
	void: `modules/${MODULE_ID}/assets/icons/void.svg`,
};

export function registerAppearanceSettings() {
	const ColorField = foundry.data.fields.ColorField;
	const FilePathField = foundry.data.fields.FilePathField;

	getGame().settings.register(MODULE_ID, POSITIVE_COLOR_SETTING, {
		name: "Beneficial change color",
		hint: "Used when Strife or Fatigue decreases, or Void Points increase.",
		scope: "client",
		config: true,
		default: DEFAULT_POSITIVE_COLOR,
		type: new ColorField({
			nullable: false,
			initial: DEFAULT_POSITIVE_COLOR,
		}) as unknown as StringConstructor,
	});

	getGame().settings.register(MODULE_ID, NEGATIVE_COLOR_SETTING, {
		name: "Harmful change color",
		hint: "Used when Strife or Fatigue increases, or Void Points decrease.",
		scope: "client",
		config: true,
		default: DEFAULT_NEGATIVE_COLOR,
		type: new ColorField({
			nullable: false,
			initial: DEFAULT_NEGATIVE_COLOR,
		}) as unknown as StringConstructor,
	});

	registerIconSetting(
		"strife",
		"Strife icon",
		"Icon shown for Strife changes. The default is inspired by the Strife symbol on L5R dice.",
		FilePathField
	);
	registerIconSetting(
		"fatigue",
		"Fatigue icon",
		"Icon shown for Fatigue changes. The default is a health-style cross.",
		FilePathField
	);
	registerIconSetting(
		"void",
		"Void Point icon",
		"Icon shown for Void Point changes. The default is an enso-style Void ring.",
		FilePathField
	);
}

function registerIconSetting(
	resource: ResourceType,
	name: string,
	hint: string,
	FilePathField: typeof foundry.data.fields.FilePathField
) {
	const defaultIcon = DEFAULT_ICONS[resource];
	const setting = ICON_SETTINGS[resource] as
		| "strifeIcon"
		| "fatigueIcon"
		| "voidIcon";
	getGame().settings.register(MODULE_ID, setting, {
		name,
		hint,
		scope: "world",
		config: true,
		default: defaultIcon,
		type: new FilePathField({
			categories: ["IMAGE"],
			nullable: false,
			blank: false,
			initial: defaultIcon,
		}) as unknown as StringConstructor,
	});
}

export function getPositiveColor(): string {
	return String(
		getGame().settings.get(MODULE_ID, POSITIVE_COLOR_SETTING) ||
			DEFAULT_POSITIVE_COLOR
	);
}

export function getNegativeColor(): string {
	return String(
		getGame().settings.get(MODULE_ID, NEGATIVE_COLOR_SETTING) ||
			DEFAULT_NEGATIVE_COLOR
	);
}

export function getResourceIcon(resource: ResourceType): string {
	return String(
		getGame().settings.get(
			MODULE_ID,
			ICON_SETTINGS[resource] as
				| "strifeIcon"
				| "fatigueIcon"
				| "voidIcon"
		) ||
			DEFAULT_ICONS[resource]
	);
}
