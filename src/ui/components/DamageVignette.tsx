import type { Actor5e } from "dnd-types";
import gsap from "gsap";
import React, { useCallback, useEffect, useRef } from "react";
import "../styles/DamageVignette.css";

interface DamageVignetteProps {
	actor: Actor5e | null;
}

export const DamageVignette: React.FC<DamageVignetteProps> = ({ actor }) => {
	const hpTweenValue = useRef<number>(1);
	const actorRef = useRef(actor);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		actorRef.current = actor;
		updateHP();
	}, [actor]);

	const updateOpacity = useCallback(() => {
		if (!ref.current) return;
		const actorHPPercent = hpTweenValue.current;

		ref.current.style.opacity = (0.6 * (1 - actorHPPercent)).toString();
	}, []);

	const updateHP = (newHPValue?: number) => {
		const updatedActor = actorRef.current;
		if (updatedActor) {
			const hpMax: number = updatedActor.system.attributes.hp?.max ?? 10;
			const hpValue: number | undefined =
				newHPValue ?? updatedActor.system.attributes.hp?.value ?? 0;

			const newHPPercent = hpValue > hpMax ? 1 : hpValue / hpMax;

			gsap.to(hpTweenValue, {
				duration: 0.75,
				ease: "power3.out",
				current: newHPPercent,
				onUpdate: () => {
					updateOpacity();
				},
			});
		} else {
			gsap.to(hpTweenValue, {
				duration: 0.75,
				ease: "power3.out",
				current: 1,
				onUpdate: () => {
					updateOpacity();
				},
			});
		}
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

	return <div ref={ref} id="damage-vignette" />;
};
