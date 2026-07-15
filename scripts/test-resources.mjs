import assert from "node:assert/strict";
import { build } from "esbuild";

const result = await build({
	entryPoints: ["./src/utils/resources.ts"],
	bundle: true,
	write: false,
	platform: "node",
	format: "esm",
});

const source = result.outputFiles[0].text;
const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString(
	"base64"
)}`;
const { diffResourceValues } = await import(moduleUrl);

const changes = diffResourceValues(
	{ strife: 1, fatigue: 4, void: 2 },
	{ strife: 3, fatigue: 1, void: 1 }
);

assert.deepEqual(changes, [
	{ resource: "strife", delta: 2, beneficial: false },
	{ resource: "fatigue", delta: -3, beneficial: true },
	{ resource: "void", delta: -1, beneficial: false },
]);

assert.deepEqual(
	diffResourceValues(
		{ strife: 2, fatigue: 2, void: 0 },
		{ strife: 2, fatigue: 2, void: 1 }
	),
	[{ resource: "void", delta: 1, beneficial: true }]
);

assert.deepEqual(
	diffResourceValues(
		{ strife: 2, fatigue: 2, void: 1 },
		{ strife: 2, fatigue: 2, void: 1 }
	),
	[]
);

console.log("Resource delta tests passed.");
