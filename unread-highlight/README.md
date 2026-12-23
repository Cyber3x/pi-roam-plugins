# Unread highlight

A Pi Roam plugin to highlight sessions in the sidebar that have an answer you haven't read.

![Sessions in the sidebar, the unread ones bold on a blue background](screenshot.png)

## Use

Unread sessions are highlighted as soon as the plugin is on: a blue background and a bold name, with the session's time
in place of the blue dot. Change that in **Your settings → Preferences → Unread sessions**:

- **Background** and **Text color**: a preset, or **Custom** for any color.
- **Pulse background**: fades between highlighted and normal. It stays still if your device reduces motion.
- **Bold name** and **Show blue dot**: on or off.

The settings are yours alone: other people on the same Pi don't see them. They follow you to every browser you sign in on.

## Install

Coming soon to npm. Once it is published:

```sh
pi-roam plugin install npm:pi-roam-unread-highlight
```

Or **Add plugin** on the Plugins page, with `npm:pi-roam-unread-highlight`. Needs Pi Roam 1.10 or newer.

## After a Pi Roam update

The settings use Pi Roam's own extension points. The highlight itself rests on the sidebar's internal markup, so an update
may break it.

## License

MIT
