# Daily Bread

A Bible reading, study and prayer app for the phone: spoken morning and evening study, Bible and reading plans, a prayer diary, research pages and a memory game for learning scripture. It works offline once everything has loaded.

What you write is kept on the phone only, never in this repository. Use Menu, Settings, "Save a copy" to back it up.

Bible texts: Berean Standard Bible, World English Bible and King James Version. Hebrew and Greek data: STEPBible.org, CC BY 4.0. Map places: OpenBible.info, CC BY. Photos: Wikimedia Commons, credited in the app.

No build step: open `index.html` through any web server. When files change, raise the version in `sw.js` (`SHELL` for the app, `DATA` only when files in bible, dict, links, orig, bg or photos change).
