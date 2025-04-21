import type { Actor5e } from "dnd-types";
import gsap from "gsap";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { getVignetteColor } from "../../settings/color";
import { getVignetteIntensity } from "../../settings/intensity";
import "../styles/DamageVignette.css";

interface DamageVignetteProps {
	actor: Actor5e | null;
}

export const DamageVignette: React.FC<DamageVignetteProps> = ({ actor }) => {
	const opacityTweenValue = useRef<number>(1);
	const actorRef = useRef(actor);
	const ref = useRef<HTMLDivElement>(null);

	const [intensity, setIntensity] = useState<number>(() =>
		getVignetteIntensity()
	);
	const [color, setColor] = useState<string>(() => getVignetteColor());

	useEffect(() => {
		const id = Hooks.on("closeSettingsConfig", () => {
			setIntensity(getVignetteIntensity());
			setColor(getVignetteColor());
		});

		return () => {
			Hooks.off("closeSettingsConfig", id);
		};
	}, []);

	useEffect(() => {
		updateHP();
	}, [intensity]);

	useEffect(() => {
		actorRef.current = actor;
		updateHP();
	}, [actor]);

	const updateOpacity = useCallback(() => {
		if (!ref.current) return;

		ref.current.style.opacity = (opacityTweenValue.current ?? 0).toString();
	}, [intensity]);

	const updateHP = (newHPValue?: number) => {
		const updatedActor = actorRef.current;
		const hpMax = updatedActor?.system.attributes.hp?.max ?? 10;
		const hpValue =
			newHPValue ?? updatedActor?.system.attributes.hp?.value ?? 0;
		const newHPPercent = hpValue > hpMax ? 1 : hpValue / hpMax;
		const newOpacity = intensity * (1 - newHPPercent);

		gsap.to(opacityTweenValue, {
			duration: 0.75,
			ease: "power3.out",
			current: updatedActor ? newOpacity : 0,
			onUpdate: updateOpacity,
		});
	};

	useEffect(() => {
		const onUpdateActor = (
			updatedActor: Actor5e,
			changed: Partial<Actor5e>
		) => {
			if (actorRef.current !== updatedActor) return;
			if (!changed) return;

			const newHPValue = changed.system?.attributes?.hp?.value;
			const newHPMax = changed.system?.attributes?.hp?.max;
			if (newHPValue !== undefined || newHPMax !== undefined) {
				updateHP(newHPValue);
			}
		};

		Hooks.on("updateActor", onUpdateActor);

		return () => {
			Hooks.off("updateActor", onUpdateActor);
		};
	}, []);

	return (
		<div
			ref={ref}
			id="damage-vignette"
			style={{
				background: `radial-gradient(ellipse at center, transparent 50%, ${color} 100%)`,
			}}
		/>
	);
};
