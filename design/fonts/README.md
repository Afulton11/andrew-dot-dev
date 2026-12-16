# Fonts for FigCraft

[The CLI recipe](../figcraft.json) loads local TrueType fonts for this session. It makes no system-wide changes. For direct desktop editing, make Newsreader and Manrope available to FigCraft. The Directory study also uses Menlo for its small labels.

These are the Latin variable faces from the pinned `@fontsource-variable/manrope` and `@fontsource-variable/newsreader` packages. FigCraft needs TrueType versions of the npm webfonts. The [Manrope](manrope-license.txt) and [Newsreader](newsreader-license.txt) licenses travel with the files.

After a font update, run `uv run design/fonts/prepare.py` and the FigCraft check in [the change guide](../../docs/changes.md). Check the bold Directory heading and italic Letterpress question in the phone frames. A substituted face can alter the line breaks.
