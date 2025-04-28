import type { Actor5e } from "dnd-types";
import gsap from "gsap";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { MODULE_ID } from "../../config/constants";
import { getVignetteColor } from "../../settings/color";
import { HP_PATH_MAX_SETTING } from "../../settings/hpPathMaxSetting";
import { HP_PATH_VALUE_SETTING } from "../../settings/hpPathValueSetting";
import { getVignetteIntensity } from "../../settings/intensity";
import { getGame } from "../../utils/game";
import "../styles/DamageVignette.css";

interface DamageVignetteProps {
    actor: Actor5e | null;
}

export const DamageVignette: React.FC<DamageVignetteProps> = ({ actor }) => {
    const opacityTweenValue = useRef<number>(0);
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

    const tweenRef = useRef<gsap.core.Tween | null>(null);

    const updateHP = (newHPValue?: number) => {
        tweenRef.current?.kill();

        const updatedActor = actorRef.current;
        if (!updatedActor) {
            tweenRef.current = gsap.to(opacityTweenValue, {
                duration: 0.75,
                ease: "power3.out",
                current: 0,
                onUpdate: updateOpacity,
            });
            return;
        }

        const hpPath = getGame().settings.get(MODULE_ID, HP_PATH_VALUE_SETTING);
        const hpMaxPath = getGame().settings.get(
            MODULE_ID,
            HP_PATH_MAX_SETTING
        );

        if (!hpPath || !hpMaxPath) return;

        const hpMax = foundry.utils.getProperty(updatedActor, hpMaxPath) ?? 10;
        const hpValue =
            newHPValue ??
            foundry.utils.getProperty(updatedActor, hpPath) ??
            hpMax;

        const newHPPercent =
            hpMax === 0 ? 1 : hpValue > hpMax ? 1 : hpValue / hpMax;
        const newOpacity = intensity * (1 - newHPPercent);

        tweenRef.current = gsap.to(opacityTweenValue, {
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

            const hpPath = getGame().settings.get(
                MODULE_ID,
                HP_PATH_VALUE_SETTING
            );
            const hpMaxPath = getGame().settings.get(
                MODULE_ID,
                HP_PATH_MAX_SETTING
            );

            if (!hpPath || !hpMaxPath) return;

            const newHPValue = foundry.utils.getProperty(changed, hpPath);
            const newHPMax = foundry.utils.getProperty(changed, hpMaxPath);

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
