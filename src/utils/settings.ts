export function sanitiseSettingString(raw: string) {
	return raw.replace(/^"(.*)"$/, "$1");
}
