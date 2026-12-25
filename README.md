# Lamp Generator

Design lamps for 3D printing, with a hole for an E27, E26, B22 or E14 lampholder in the bottom, and download them as STL.

**Open the app:** https://pdaa.github.io/lamp-generator/

## How to use it

1. Pick **tall** or **wide**, and set the height, width and wall.
2. Under **Socket**, pick your lampholder (**E27**, **E26**, **B22** or **E14**). It sets the usual **hole** size, which you can fine-tune to your holder. Then set the **plate** thickness, how high the holder sticks up, and your **bulb**. The preview shows the holder and bulb inside the lamp.
3. Under **Top**, choose **open**, **lid** or **closed**. The lid is a separate part that sits on the rim with a plug inside it; set its thickness, plug depth, fit and an optional vent hole. Closed makes the lamp curve in to a point at the top: pick a roof shape (**dome**, **ogive**, **cone**, **spire**, **onion**, **bell** or **flat**) and fine-tune its **roof height**, **shoulder**, **point**, **bulge**, **tip round** (how rounded the top is) and **tip angle**. A rounded tip closes over like a small ceiling at the very top; the app tells you how big it is. With a closed top the bulb has to go in through the socket hole, so it must be narrower than the hole.
4. Shape the outline in the **profile** editor: drag the points sideways for width, and up or down for height. The dotted lines show how narrow the lamp can go around the socket.
5. Shape the sides with **cross-section**, **ridges**, **pattern**, **cutout** (voronoi or holes), **twist**, **bands** and **wobble**.
6. Or press **Randomize** for a new design. **Back** goes to the previous one.
7. Press **Download STL** (and **Download lid** if you made one).

## Printing

- **Single wall:** print in vase mode (Cura "Spiralize Outer Contour", PrusaSlicer, Bambu Studio and Orca "Spiral vase") with enough bottom layers for the plate. The app tells you how many.
- **Thick wall (0.8-5 mm) and cutouts:** print normally with no infill. The app tells you how many walls to use.
- **Lid:** print it flat side down.
- **Safe mode** is on by default. It changes the design so it prints without sagging or gaps. Set your **line width**, **layer height** and **max overhang** under Print check so it matches your printer.
- Purple areas in the preview are too steep to print well.

## Assembly

Put the lampholder through the hole and clamp the plate between its two shade rings. Put the bulb in from the top, then the lid on if you have one. On a closed lamp, the bulb and holder go in from below through the socket hole, so use a bulb narrower than the hole and fix the holder from underneath. Use LED bulbs only: PLA softens around 60 °C. The info line warns you if the bulb is close to the wall or can't fit through the top.

**Copy link** saves the exact design as a link you can share or come back to.
