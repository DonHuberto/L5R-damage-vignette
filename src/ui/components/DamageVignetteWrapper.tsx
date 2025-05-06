import type { Actor5e, Token5e } from "dnd-types";
import React, { useEffect, useRef, useState } from "react";
import { MODULE_ID } from "../../config/constants";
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
            } else {
                if (
                    getGame().settings.get(
                        MODULE_ID,
                        "prioritiseCharacterToken"
                    )
                ) {
                    const t = canvas.tokens?.controlled.find(
                        (t) => t.actor === game.user?.character && token !== t
                    );
                    if (t) return;
                }

                if (controlled) setActor(token.actor as Actor5e);
                else {
                    const other = canvas.tokens?.controlled.find(
                        (t) => t !== token
                    );
                    if (other && other.actor) setActor(other.actor);
                    else setActor(null);
                }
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
