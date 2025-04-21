import type { Actor5e, Token5e } from "dnd-types";
import gsap from "gsap";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { isVignetteEnabled } from "../../settings/enableVignette";
import { getGame } from "../../utils/game";
import { log } from "../../utils/logging";
import "./../styles/DamageVignetteWrapper.css";
import { DamageVignette } from "./DamageVignette";

export const DamageVignetteWrapper: React.FC = () => {
	const [actor, setActor] = useState(
		getGame().user?.character
			? (getGame().user?.character as Actor5e)
			: null
	);
	const vignetteRef = useRef<HTMLDivElement>(null);
	const targetActorRef = useRef<Actor5e | null>(null);

	useEffect(() => {
		log("Actor changed to", actor?.name ?? "null");
	}, [actor]);

	useEffect(() => {
		gsap.set(vignetteRef.current, { opacity: 0 });

		const controlToken = (token: Token5e, controlled: boolean) => {
			if (!isVignetteEnabled()) {
				reverseAnimation();
			} else if (controlled && token.actor) {
				playAnimation(token.actor);
			} else {
				reverseAnimation();
			}
		};

		if (actor) playAnimation(actor);

		Hooks.on("controlToken", controlToken);

		return () => {
			Hooks.off("targetToken", controlToken);
		};
	}, []);

	const timelineRef = useRef<gsap.core.Timeline | null>(null);

	const playAnimation = useCallback((a: Actor5e) => {
		targetActorRef.current = a;
		// Create a new timeline or continue with the existing one
		if (!timelineRef.current) {
			timelineRef.current = gsap.timeline();
		}

		timelineRef.current.to(vignetteRef.current, {
			opacity: 1,
			duration: 0.5,
			delay: 0.2,
			ease: "back.out(1.7)",
			onStart: () => {
				if (targetActorRef.current === a) setActor(a);
			},
		});
	}, []);

	const reverseAnimation = useCallback(() => {
		targetActorRef.current = null;

		if (timelineRef.current) timelineRef.current.kill();

		timelineRef.current = gsap.timeline();

		timelineRef.current.to(vignetteRef.current, {
			y: 100,
			opacity: 0,
			duration: 0.5,
			ease: "back.in(1.7)",
			onComplete: () => {
				if (!targetActorRef.current) setActor(null);
			},
		});
	}, []);

	return (
		<div id="damage-vignette-wrapper" ref={vignetteRef}>
			<DamageVignette actor={actor} />
		</div>
	);
};
