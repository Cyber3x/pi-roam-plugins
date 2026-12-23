# Project colors

A Pi Roam plugin to color projects in the sidebar: the name, the folder icon and, if you like, the sessions too.

![Projects and their sessions in the sidebar, each project in its color](screenshot.png)

## Use

Right-click a project (or use its ⋯), choose **Color…** and pick one of eight. **None** takes the color away.

- Colors are yours alone: other people on the same Pi don't see them. They follow you to every browser you sign in on.
- To color a project's sessions too, turn on **Your settings → Preferences → Project colors → Color sessions too**. Pinned
  sessions, listed apart from their project, keep their look.
- Where the sidebar shows a chevron in the folder's place (under the pointer, and on phones), only the name is colored.

## Install

Coming soon to npm. Once it is published:

```sh
pi-roam plugin install npm:pi-roam-project-colors
```

Or **Add plugin** on the Plugins page, with `npm:pi-roam-project-colors`. Needs Pi Roam 1.10 or newer.

## After a Pi Roam update

The menu item, the folder icon and the stored colors use Pi Roam's own extension points. Two things rest on the sidebar's
internal markup, so an update may break them: the names' color, and the folder showing as open.

## License

MIT
