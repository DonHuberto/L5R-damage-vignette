interface ColorPickerOptions {
	format?: "hex" | "hexa" | "rgb" | "rgba";
	alphaChannel?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface ColorSettingConfig<T = string> extends SettingConfig<T> {}

interface ColorPickerStatic {
	register<T = string>(
		namespace: string,
		key: string,
		config: ColorSettingConfig<T>,
		colorConfig?: ColorPickerOptions
	): void;
}

declare const ColorPicker: ColorPickerStatic;
