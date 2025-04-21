import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import { registerSettings } from "./settings/_registerSettings";

Hooks.once("init", function () {
	registerSettings();
});

Hooks.once("ready", () => {
	const reactRoot = document.createElement(
		"aeris-damage-vignette-react-root"
	);

	const root = ReactDOM.createRoot(document.body.appendChild(reactRoot));
	root.render(
		<React.StrictMode>
			<App />
		</React.StrictMode>
	);
});
