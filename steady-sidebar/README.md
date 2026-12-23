# Steady sidebar

A Pi Roam plugin that keeps the sessions in the sidebar from moving.

Pi Roam moves a session to the top of its list when you write to it and when it answers. With this plugin each list,
Pinned too, shows its sessions in the order they were made, the newest first. Status marks and times still change.

There is nothing to set. Turn the plugin off to get Pi Roam's order back.

## Install

Coming soon to npm. Once it is published:

```sh
pi-roam plugin install npm:pi-roam-steady-sidebar
```

Or **Add plugin** on the Plugins page, with `npm:pi-roam-steady-sidebar`. Needs Pi Roam 1.10 or newer.

## Good to know

- Where Pinned is long enough to have a "More" button, which sessions show before you press it is still by activity.
- In browsers without the CSS property `reading-flow`, Tab and screen readers still go through the sessions by activity.

## After a Pi Roam update

Pi Roam has no extension point for the order of sessions, so the plugin rests on the sidebar's internal markup. If
sessions move again after an update, that is why.

## License

MIT
