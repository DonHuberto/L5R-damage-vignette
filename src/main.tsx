import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import { registerSettings } from "./settings/_registerSettings";

Hooks.once("init", function () {
	registerSettings();
});

Hooks.once("ready", () => {
	if (game.system?.id !== "l5r5e") {
		ui.notifications?.error(
			"L5R Resource Vignette requires the l5r5e game system."
		);
		return;
	}

	const reactRoot = document.createElement(
		"l5r-damage-vignette-react-root"
	);

	const root = ReactDOM.createRoot(document.body.appendChild(reactRoot));
	root.render(
		<React.StrictMode>
			<App />
		</React.StrictMode>
	);
});
