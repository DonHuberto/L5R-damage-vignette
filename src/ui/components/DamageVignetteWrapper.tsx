import type { Actor5e, Token5e } from "dnd-types";
import React, { useEffect, useRef, useState } from "react";
import { isVignetteEnabled } from "../../settings/enableVignette";
import { getGame } from "../../utils/game";
import "./../styles/DamageVignetteWrapper.css";
import { DamageVignette } from "./DamageVignette";

export const DamageVignetteWrapper: React.FC = () => {
    const [actor, setActor] = useState(
        getGame().user?.character
            ? (getGame().user?.character as Actor5e)
            : null
    );
    const vignetteRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const controlToken = (token: Token5e, controlled: boolean) => {
            if (!isVignetteEnabled()) {
                setActor(null);
            } else if (controlled && token.actor) {
                setActor(token.actor as Actor5e);
            } else {
                setActor(null);
            }
        };

        Hooks.on("controlToken", controlToken);

        return () => {
            Hooks.off("targetToken", controlToken);
        };
    }, []);

    return (
        <div id="damage-vignette-wrapper" ref={vignetteRef}>
            <DamageVignette actor={actor} />
        </div>
    );
};
