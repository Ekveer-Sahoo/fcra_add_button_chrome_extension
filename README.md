# FCRA FC-4 Add Button Fix

Fixes the "Click here to add Detail of Activity/Project" button on the FCRA
FC-4 form (`https://fcraonline.gov.in/fc-4`) when a long activity/project
list pushes it off-screen or clips it out of view.

What it does on that page:
- Removes any `overflow: hidden` / `max-height` clipping on the button's
  parent containers.
- Forces the button to stay visible, on top, and clickable.
- Adds a floating "+ Add Activity/Project" button in the bottom-right
  corner that scrolls to and clicks the real button for you, as a backup
  if the layout fix alone doesn't do it.

## Install (Chrome, unpacked)

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top-right toggle).
3. Click **Load unpacked**.
4. Select this folder (`fcra_add_button_chrome_extension`).
5. Open `https://fcraonline.gov.in/fc-4` — the button should now be usable.

## Sharing with others

Zip this folder and send it. Recipients follow the same "Load unpacked"
steps above. No Chrome Web Store listing is required.
