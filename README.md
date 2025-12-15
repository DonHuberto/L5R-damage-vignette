# Aeris Damage Vignette

A Foundry VTT module that applies a dynamic vignette effect as the controlled token loses HP.

Fully system-agnostic - the HP Value and Max HP property paths can be configured in the module settings for compatibility with any game system.

## Feature Demo

![Feature Demo](assets/damage-vignette-demo.mp4)

## Installation

1. Copy the manifest URL: https://aeris-fvtt.gitlab.io/aeris-damage-vignette/module.json
2. Paste the manifest URL at the bottom of the install module interface in foundry. This can be found by:
    1. Opening FoundryVTT
    2. Navigating to the **"Add-On-Modules"** tab
    3. Clicking **"Install module"** at the top"
    4. The Manifest URL text box is at the bottom of the new window
3. Click **install**. Install any other dependencies that are required.
4. Open your world and activate the **Aeris Damage Vignette** module.
5. **Set up the HP Value and Max HP Paths**:
    - Open **Settings → Configure Settings → Module Settings → Aeris Damage Vignette**.
    - Set the correct property paths for your system:
        - For D&D5e, the defaults (`system.attributes.hp.value` and `system.attributes.hp.max`) should work.
        - For other systems (e.g., Pathfinder, custom systems), adjust the paths accordingly.

## Compatibility

-   **Foundry VTT**: Version 12
-   **Requires**:
    -   Color Picker

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have feedback, feel free to reach out to me on **Discord**: `@robxnlifts`, or join my [discord server](https://discord.gg/9ccXvfrFBW) which has a specific channel for this module.
