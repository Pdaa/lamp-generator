# Changelog

## v1.6.0 — 2026-12-25
- Download counter shown to everyone, and a donation line (hidden until the MobilePay Box link is filled in), the same as the other apps.

## v1.5.0 — 2026-12-19
- Patterns go all the way to the top. Holes: the rows are spread so the lowest and highest holes end right at the solid rims (Solid rim sets how much plain wall is left). Closed top: holes and Voronoi run up into the roof with only a 3 mm band at the tip, and surface patterns keep their depth up the roof instead of fading with it.

## v1.4.0 — 2026-12-19
- Closed top is less pointy: Tip round rounds the point into a cap (12 mm by default, 0 for a sharp point). The cap is made by rolling a ball into the tip, so it runs smoothly into the roof, and the roof is stretched back to the full height.
- Warning with the size of the part of the cap that closes over like a ceiling, and how to print it.

## v1.3.0 — 2026-12-19
- Closed top reworked: roof shapes dome, ogive, cone, spire, onion, bell and flat, and sliders for roof height, shoulder (how long it stays full), point (round to slim), bulge (onion or pinched) and tip angle.
- Smooth curves: the roof leaves the body with no crease, the whole ring tapers together so ridges, patterns and twist flow into the tip, and the roof is smoothed up and down. It stays printable: never leaning in more than the tip angle, which is never more than the max overhang.

## v1.2.0 — 2026-12-19
- Closed top: the lamp curves in to a point, as part of the print. Roof angle sets how pointed it is; it never leans in more than the max overhang, nor (in safe mode) more than the layers can take, so it prints without support. Works with single and thick walls and cutouts, and the profile editor shows the roof.
- Warning when the bulb is too wide to go in through the socket hole of a closed lamp.

## v1.1.0 — 2026-12-19
- Socket selector: E27 (40.5 mm hole), E26 (38 mm), B22 (29.5 mm) and E14 (29 mm). Picking one sets the hole, the holder width in the preview and fit check, and which bulbs can be picked; the hole can still be fine-tuned.
- Small bulbs: C35 candle, G45 globe and P45 golf ball.

## v1.0.0 — 2026-12-19
- First version, built from the Vase Mode Generator v1.15.0: same profile editor, cross-sections, ridges, patterns, cutouts, twist, bands, wobble, safe mode and print check.
- Tall and wide lamps, each with their own profiles.
- Socket: a flat bottom plate with a hole for an E27 lampholder (hole size and plate thickness can be set). In vase mode the plate prints as the bottom layers. The lamp never gets narrower than the hole and plate need.
- Bulb check: A60, ST64, G80, G95 or G125 bulb and the lampholder shown in the preview; warnings when the bulb is close to the wall, doesn't fit through the top opening, sticks out of the top or touches the lid.
- Top: open, or a separate lid that follows the top outline, with a plug that fits inside the rim (thickness, plug depth, fit and vent hole). Download lid saves it ready to print, flat side down.
- Tests: every design checked for a closed mesh with the hole through the bottom; lids closed with and without vent.
