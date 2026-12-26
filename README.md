# Print Scale Check

Plan a uniform resize before opening your slicer. Download [index.html](https://github.com/Vishisht6/print-scale-check/raw/refs/heads/main/index.html), save it and open it in your browser. No installation, network connection or model upload required.

## Try it

1. Enter the bounding box of your model in millimetres. Z is vertical.
2. Choose the dimension you want to match and enter a target in mm, cm or inches.
3. Enter the usable print volume and optional clearance on each side of the bed.
4. Check the top view and height gauge. Rotate 90° if suggested, or choose the largest fit for the selected orientation. Apply the displayed uniform percentage to the original model in your slicer.

For an 80 × 60 × 100 mm model, a target height of 2.5 inches gives **63.5%** and **50.8 × 38.1 × 63.5 mm**. Switching units preserves the physical target.

## Limits

Assumes a rectangular build space and axis-aligned dimensions. Rotation swaps X and Y after scaling. Side clearance reserves space on both edges of X and Y only. Check supports, brim, clips, excluded areas and actual toolhead clearance in your slicer. Readouts are rounded. Always check final dimensions before printing.

## Development

Run `node --test scale.test.cjs` with Node 20+ to test the calculation engine. No packages required. For a UI check, try changing units, clearing a field, rotating, fitting to the bed and resetting. Report issues with the original dimensions, settings, browser and expected result. Please omit private model files.

MIT licensed. See [LICENSE](LICENSE).
