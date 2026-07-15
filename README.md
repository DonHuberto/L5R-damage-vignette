# L5R Resource Vignette

A Foundry VTT 14 module for [DonHuberto's L5R5e system](https://github.com/DonHuberto/Nasze_L5R_FoundryVTT). It displays animated token notifications whenever Strife, Fatigue, or Void Points change.

Notifications use the compact format `<sign><amount><icon>`, for example `+2` followed by the Strife icon. The sign always follows the numerical pool change. Color conveys whether the change helps or harms the character:

- increasing Strife or Fatigue is harmful;
- decreasing Strife or Fatigue is beneficial;
- increasing Void Points is beneficial;
- decreasing Void Points is harmful.

Simultaneous resource changes are stacked beneath the token and staggered. A separate safety delay keeps them away from Foundry's scrolling status-effect text such as `+Compromised`.

## Installation

1. Copy the manifest URL: `https://github.com/DonHuberto/L5R-damage-vignette/releases/latest/download/module.json`
2. Paste the manifest URL at the bottom of the install module interface in foundry. This can be found by:
    1. Opening FoundryVTT
    2. Navigating to the **"Add-On-Modules"** tab
    3. Clicking **"Install module"** at the top"
    4. The Manifest URL text box is at the bottom of the new window
3. Click **install**. Install any other dependencies that are required.
4. Open an `l5r5e` world and activate **L5R Resource Vignette**.

## Configuration

Open **Settings → Configure Settings → Module Settings → L5R Resource Vignette**. You can configure:

- beneficial and harmful colors;
- Strife, Fatigue, and Void Point image files through Foundry's file picker;
- the status-effect safety delay, stagger delay, and animation duration;
- whether notifications are enabled for the current client.

## Compatibility

- **Foundry VTT**: Version 14
- **System**: `l5r5e` 1.14.101 or newer from DonHuberto's fork
- **External modules**: none

## License

This fork retains the original MIT license. See `LICENSE.txt`.

## Support

This module is a system-specific fork of [Aeris Damage Vignette](https://gitlab.com/aeris-fvtt/aeris-damage-vignette) by Robin Chand.
