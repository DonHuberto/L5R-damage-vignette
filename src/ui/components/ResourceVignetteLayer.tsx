import React, { useEffect, useMemo, useRef, useState } from "react";
import { ResourceType } from "../../config/constants";
import {
	getNegativeColor,
	getPositiveColor,
	getResourceIcon,
} from "../../settings/appearance";
import { isVignetteEnabled } from "../../settings/enableVignette";
import {
	getStackDelay,
	getStatusDelay,
	getVignetteDuration,
} from "../../settings/timing";
import {
	containsResourceUpdate,
	diffResourceValues,
	readResourceValues,
	ResourceValues,
} from "../../utils/resources";
import "../styles/ResourceVignette.css";

interface ResourceVignetteNotice {
	id: string;
	tokenId: string;
	resource: ResourceType;
	delta: number;
	beneficial: boolean;
	color: string;
	icon: string;
	delay: number;
	duration: number;
}

type ActorSnapshotQueue = Map<string, ResourceValues[]>;

export const ResourceVignetteLayer: React.FC = () => {
	const [notices, setNotices] = useState<ResourceVignetteNotice[]>([]);
	const snapshots = useRef<ActorSnapshotQueue>(new Map());
	const sequence = useRef(0);

	useEffect(() => {
		const preUpdateId = Hooks.on(
			"preUpdateActor",
			(actor: Actor.Implementation, changed: Actor.UpdateData) => {
				if (!containsResourceUpdate(changed)) return;
				const actorKey = actor.uuid;
				if (!actorKey) return;
				const queue = snapshots.current.get(actorKey) ?? [];
				queue.push(readResourceValues(actor));
				snapshots.current.set(actorKey, queue);
			}
		);

		const updateId = Hooks.on(
			"updateActor",
			(actor: Actor.Implementation, changed: Actor.UpdateData) => {
				if (!containsResourceUpdate(changed)) return;
				const actorKey = actor.uuid;
				if (!actorKey) return;

				const queue = snapshots.current.get(actorKey) ?? [];
				const before = queue.shift();
				if (queue.length > 0) snapshots.current.set(actorKey, queue);
				else snapshots.current.delete(actorKey);
				if (!before || !isVignetteEnabled()) return;

				const deltas = diffResourceValues(before, readResourceValues(actor));
				if (deltas.length === 0) return;

				const tokens = getActorTokens(actor);
				if (tokens.length === 0) return;

				const statusDelay = getStatusDelay();
				const stackDelay = getStackDelay();
				const duration = getVignetteDuration();
				const newNotices = tokens.flatMap((token) =>
					deltas.map((change, index) => ({
						id: `${actorKey}-${token.id}-${Date.now()}-${sequence.current++}`,
						tokenId: token.id!,
						resource: change.resource,
						delta: change.delta,
						beneficial: change.beneficial,
						color: change.beneficial
							? getPositiveColor()
							: getNegativeColor(),
						icon: getResourceIcon(change.resource),
						delay: statusDelay + index * stackDelay,
						duration,
					}))
				);

				setNotices((current) => [...current, ...newNotices]);
				for (const notice of newNotices) {
					window.setTimeout(
						() =>
							setNotices((current) =>
								current.filter((item) => item.id !== notice.id)
							),
						notice.delay + notice.duration + 150
					);
				}
			}
		);

		return () => {
			Hooks.off("preUpdateActor", preUpdateId);
			Hooks.off("updateActor", updateId);
		};
	}, []);

	const grouped = useMemo(() => {
		const result = new Map<string, ResourceVignetteNotice[]>();
		for (const notice of notices) {
			const group = result.get(notice.tokenId) ?? [];
			group.push(notice);
			result.set(notice.tokenId, group);
		}
		return result;
	}, [notices]);

	return (
		<>
			{Array.from(grouped.entries()).map(([tokenId, tokenNotices]) => (
				<TokenNoticeStack
					key={tokenId}
					tokenId={tokenId}
					notices={tokenNotices}
				/>
			))}
		</>
	);
};

function getActorTokens(actor: Actor.Implementation): Token.Implementation[] {
	const currentCanvas = canvas;
	if (!currentCanvas?.ready) return [];
	return (
		currentCanvas.tokens?.placeables.filter(
			(token) => token.actor === actor && token.visible && Boolean(token.id)
		) ?? []
	);
}

const TokenNoticeStack: React.FC<{
	tokenId: string;
	notices: ResourceVignetteNotice[];
}> = ({ tokenId, notices }) => {
	const stackRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let animationFrame = 0;
		const updatePosition = () => {
			const currentCanvas = canvas;
			const token = currentCanvas?.tokens?.get(tokenId);
			const element = stackRef.current;
			if (currentCanvas?.stage && token && element) {
				const position = canvasPointToViewport(token.center.x, token.center.y);
				const zoom = currentCanvas.stage.scale.x || 1;
				const tokenOffset = (token.h * zoom) / 2;
				if (position) {
					element.style.left = `${position.x}px`;
					element.style.top = `${position.y + tokenOffset + 18}px`;
				}
				element.style.display = token.visible ? "flex" : "none";
			}
			animationFrame = window.requestAnimationFrame(updatePosition);
		};

		animationFrame = window.requestAnimationFrame(updatePosition);
		return () => window.cancelAnimationFrame(animationFrame);
	}, [tokenId]);

	return (
		<div ref={stackRef} className="l5r-resource-vignette-stack">
			{notices.map((notice) => (
				<div
					key={notice.id}
					className={`l5r-resource-vignette ${
						notice.beneficial ? "is-beneficial" : "is-harmful"
					}`}
					style={
						{
							"--vignette-color": notice.color,
							"--vignette-delay": `${notice.delay}ms`,
							"--vignette-duration": `${notice.duration}ms`,
						} as React.CSSProperties
					}
					aria-label={`${formatSigned(notice.delta)} ${resourceLabel(
						notice.resource
					)}`}
				>
					<span className="l5r-resource-vignette-value">
						{formatSigned(notice.delta)}
					</span>
					<img
						className="l5r-resource-vignette-icon"
						src={notice.icon}
						alt=""
					/>
				</div>
			))}
		</div>
	);
};

function canvasPointToViewport(
	x: number,
	y: number
): { x: number; y: number } | null {
	const currentCanvas = canvas;
	if (!currentCanvas?.stage || !currentCanvas.app) return null;
	const point = currentCanvas.stage.worldTransform.apply({ x, y });
	const app = currentCanvas.app as unknown as {
		canvas?: HTMLCanvasElement;
		view?: HTMLCanvasElement;
		renderer: { screen: { width: number; height: number } };
	};
	const view = app.canvas ?? app.view;
	if (!view) return null;
	const rect = view.getBoundingClientRect();
	const screen = app.renderer.screen;
	return {
		x: rect.left + point.x * (rect.width / screen.width),
		y: rect.top + point.y * (rect.height / screen.height),
	};
}

function formatSigned(value: number): string {
	return `${value > 0 ? "+" : "−"}${Math.abs(value)}`;
}

function resourceLabel(resource: ResourceType): string {
	if (resource === "void") return "Void Points";
	return resource[0].toUpperCase() + resource.slice(1);
}
