# SKYBREAK — Island Flight

A single-player, low-poly 3D arcade flight game built with **Three.js**, **Vite**, and JavaScript. Fly a small propeller aircraft over a peaceful island, explore the coastline, and take out destructible structures. This is a real-time WebGL game; HTML is only the browser entry point.

## Run locally

1. Install [Node.js LTS](https://nodejs.org/).
2. Download or clone this repository.
3. Open the project folder in a terminal.
4. Run `npm install`.
5. Run `npm run dev` and open the local URL printed by Vite.

To make a production build, run `npm run build`. The output is written to `dist/`.

## Publish on GitHub Pages (no local Node.js required)

This repository includes `.github/workflows/deploy.yml`. After uploading the **entire project source** to a GitHub repository on the `main` branch:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push/commit the files to `main` (or use **Actions → Build and deploy SKYBREAK to GitHub Pages → Run workflow**).
4. Wait for the workflow to finish with a green check. Your playable game URL will be `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

GitHub Actions installs Node.js, builds the Vite project, and deploys the generated `dist` folder automatically. Do **not** publish the raw project root as a Pages branch, and do **not** upload `node_modules` or a manually generated `dist` folder when using this workflow.

## Controls

| Input | Action |
| --- | --- |
| `W` / `S` or `↑` / `↓` | Pitch up / down |
| `A` / `D` or `←` / `→` | Bank and turn |
| `Shift` | Boost |
| `Ctrl` | Reduce throttle |
| `Space` | Fire |
| `C` | Toggle chase / close camera |
| `Esc` | Pause |

Touch controls appear on narrow screens.

## Game features

- Procedural low-poly island terrain, beaches, distant islands, mountains, forest, harbor, lighthouse, town, and stylized clouds.
- Custom-built low-poly propeller aircraft with a chase camera.
- Arcade flight model with pitch, banking, turning, throttle, and boost.
- 18 destructible targets, including houses, water towers, and wind turbines.
- Projectile impacts, debris, hit feedback, score tracking, and synthesized sound effects.
- Start screen, pause menu, flight HUD, altitude, airspeed, heading, and target progress.
- Responsive keyboard and touch controls.

## Tech

- Three.js for 3D rendering and scene management
- Vite for local development and production bundling
- Vanilla JavaScript and CSS for game logic and interface

## Notes

The flight model is intentionally arcade-like rather than a certified aerodynamic simulation. The island and structures are generated from original primitive geometry at runtime. No external 3D model assets are required.

## License

MIT — see [LICENSE](LICENSE).
