<div align="center">

![banner](assets/banner.svg)

# 🌱 Water My Plants

A small Electron desktop app that tracks when each of your plants needs watering, so none of them quietly die on your desk.

![Water My Plants screenshot](assets/image-0215dd09.png)

</div>

<details>
<summary><b>features</b></summary>

- add a plant with its watering interval (e.g. every 3 days)
- plants are sorted by urgency — most overdue first
- clear status per plant: *next water in x day(s)*, *water today!*, or *overdue by x day(s)!*
- one-click **💧 watered** button resets the countdown
- shows when each plant was last watered
- data persists between launches via `localstorage`
- delete plants you no longer have

</details>

<details>
<summary><b>run it</b></summary>

```bash
npm install
npm start
```

</details>

<details>
<summary><b>built with</b></summary>

- [electron](https://www.electronjs.org/) for the desktop shell (`main.js`)
- vanilla html/css/javascript for the ui (`index.html`, `style.css`, `app.js`) — no frameworks

</details>

<details>
<summary><b>roadmap</b></summary>

- [ ] desktop notifications when a plant is due
- [ ] edit a plant's name/interval after adding it
- [ ] per-plant photos

</details>

## what i learned

- electron lets a plain html/css/javascript page run as a desktop app, with `main.js` as the shell and the ui staying framework-free
- `localstorage` is enough to persist the plant list between launches for a small single-user app
- sorting plants by urgency (most overdue first) makes the list useful at a glance, without needing a dashboard
