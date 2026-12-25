# 🌱 Water My Plants

A small Electron desktop app that tracks when each of your plants needs watering, so none of them quietly die on your desk.

![Water My Plants screenshot](assets/image-0215dd09.png)

## Features

- Add a plant with its watering interval (e.g. every 3 days)
- Plants are sorted by urgency — most overdue first
- Clear status per plant: *Next water in X day(s)*, *Water today!*, or *Overdue by X day(s)!*
- One-click **💧 Watered** button resets the countdown
- Shows when each plant was last watered
- Data persists between launches via `localStorage`
- Delete plants you no longer have

## Run it

```bash
npm install
npm start
```

## Built with

- [Electron](https://www.electronjs.org/) for the desktop shell (`main.js`)
- Vanilla HTML/CSS/JavaScript for the UI (`index.html`, `style.css`, `app.js`) — no frameworks

## Roadmap

- [ ] Desktop notifications when a plant is due
- [ ] Edit a plant's name/interval after adding it
- [ ] Per-plant photos
