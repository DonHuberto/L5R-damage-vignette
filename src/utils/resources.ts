import {
	RESOURCE_ORDER,
	RESOURCE_PATHS,
	ResourceType,
} from "../config/constants";

export type ResourceValues = Record<ResourceType, number>;

export interface ResourceDelta {
	resource: ResourceType;
	delta: number;
	beneficial: boolean;
}

export function readResourceValues(actor: Actor.Implementation): ResourceValues {
	return {
		strife: readNumber(actor, RESOURCE_PATHS.strife),
		fatigue: readNumber(actor, RESOURCE_PATHS.fatigue),
		void: readNumber(actor, RESOURCE_PATHS.void),
	};
}

function readNumber(actor: Actor.Implementation, path: string): number {
	const value = Number(foundry.utils.getProperty(actor, path));
	return Number.isFinite(value) ? value : 0;
}

export function containsResourceUpdate(changed: Actor.UpdateData): boolean {
	return RESOURCE_ORDER.some(
		(resource) =>
			foundry.utils.getProperty(changed, RESOURCE_PATHS[resource]) !== undefined
	);
}

export function diffResourceValues(
	before: ResourceValues,
	after: ResourceValues
): ResourceDelta[] {
	return RESOURCE_ORDER.flatMap((resource) => {
		const delta = after[resource] - before[resource];
		if (delta === 0) return [];

		return [
			{
				resource,
				delta,
				beneficial: resource === "void" ? delta > 0 : delta < 0,
			},
		];
	});
}
