# Our Little Universe

A New Year 2027 island adventure for two. Walk across the lantern bridge, ride the Ferris wheel, take a moonlight cruise, or sit together at the beach cinema.

## Play locally

With Python 3 installed, run `python -m http.server 8080` from this folder and visit http://localhost:8080. The complete playable site, including the cinema video, is in the repository root.

Use the joystick, arrow keys, or WASD to move. Drag to turn the camera, or open the island map to visit a destination.

## Edit and build

Use Node.js 20 or newer and npm.

```sh
npm ci
node build.mjs
node --test camera.test.mjs movement.test.mjs
```

The build updates `icons.js` and `app.js`. Keep the HTML, styles, fonts and media in the repository root in place. The letter is in `main.js`. Personalizations made in the browser are saved on that device.

## Privacy

This project contains a personal letter and a supplied music video. The repository is public as requested. Anyone can access the personal letter and the included media.
