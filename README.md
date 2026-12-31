# 💗 Our Little Universe

**A romantic, interactive 3D island adventure for New Year 2027.**

An island for two, filled with lantern-lit paths, a Ferris wheel, a moonlight yacht cruise, a beach cinema and small surprises. Explore together at your own pace and discover the memories hidden around the island.

[Open the original website](https://starlit-cove-2027-j7q.balmyseed16384.chatgpt.site/) (access may require signing in).

## Features

| Experience | What to discover |
| --- | --- |
| 🏝️ Island adventure | Explore the tropical island together with animated characters, cottages, palms, bridges and glowing lanterns. |
| 🎡 Ferris wheel | Sit together in a gondola, ride above the island and share a romantic moment near the top. |
| 🛥️ Moonlight cruise | Board the yacht and enjoy the ocean view with a personalized New Year greeting. |
| 💌 Love letter | Open a personal New Year message. |
| 🎈 Balloon surprise | Meet the bunny messenger, receive a pink balloon and watch it turn into falling hearts and a love message. |
| 🎬 Beach cinema | Sit together and play the included Tera Ban Jaunga video directly on the screen, or open the cinema menu for a slideshow. |
| 💃 Dance studio | Walk onto the illuminated dance floor to start dancing automatically. |
| 📷 Photo album | Browse memories and save your favorite pictures. |
| 💖 Hidden hearts | Collect three hidden hearts to discover little messages. |
| 🎆 New Year celebration | Enjoy the countdown, fireworks and personalized greeting. |

## How to play

1. Open the website and select **Start Adventure**.
2. Walk across the bridge to explore the island.
3. Tap a location marker or use the island map to visit an attraction instantly.
4. Collect the hidden hearts and explore the romantic surprises.

| Control | Action |
| --- | --- |
| WASD / arrow keys | Walk around the island |
| On-screen joystick | Move on mobile or touch devices |
| Drag the scene | Rotate the camera |
| Map button | Jump to an attraction |
| Speaker button | Toggle sound |
| Fullscreen button | Enter or exit fullscreen |

The cinema uses standard video playback controls. If a browser blocks autoplay, tap Play on the cinema screen.

## Technology

- **HTML5, CSS3 and JavaScript** for the interface, animations and interactions
- **Three.js** for the 3D environment and characters
- **esbuild** for bundling the source code into `app.js`
- **Lucide** icons and locally bundled web fonts
- **Web Audio and HTML5 media playback** for sound and the beach cinema
- **Browser storage** for local personalization and progress

No backend or API key is required to run the project.

## Run locally

Clone the repository and start a static web server.

```bash
git clone https://github.com/Abhishek1158kum/Our_little_universe.git
cd Our_little_universe
python -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080) in a modern browser. Python 3 is required for this example. The repository already contains the bundled application and its media, so no build is required to play.

## Development

Install Node.js 20 or later and run:

```bash
npm ci
node build.mjs
node --test camera.test.mjs movement.test.mjs
```

The build regenerates `icons.js` and `app.js`. The tests cover camera visibility, movement collision, attraction access and ride boarding.

### Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Website entry point |
| `style.css` | Responsive interface and visual styling |
| `main.js` | Game state, menus, letter and interactions |
| `world.js`, `layout.js` | Island environment, objects and movement layout |
| `camera.js`, `cpu.js` | Camera behavior and rendering support |
| `beach.js`, `cinema.js`, `dance.js` | Cinema and dance attractions |
| `messenger.js`, `surprise.js`, `surprise-art.js` | Balloon surprise and heart animations |
| `sky-show.js`, `welcome.js` | New Year effects and entrance sign |
| `build.mjs`, `app.js` | Build script and generated browser bundle |
| `*.webp`, `*.mp3`, `*.mp4`, `*.woff2` | Included artwork, sound, video and fonts |

## GitHub Pages deployment

This repository has a runnable `index.html` in its root. To publish it with GitHub Pages:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)`.
4. Click **Save** and wait for GitHub to display the live website URL.

## Privacy and media

This repository is public. Its personal letter and uploaded video are visible to anyone with access to the public repository. Personalization changes made while playing are stored locally in the visitor's browser. The included video was supplied for this project, and third-party media and fonts retain their respective rights. Font and library license notices are included in the repository.

---

**Created by Abhishek Kumar** · Made with love for New Year 2027.
