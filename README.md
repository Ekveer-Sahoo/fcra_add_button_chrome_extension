![FCRA Add Button: brings back the add activity button when a long FC-4 list hides it](docs/images/banner.png)

# FCRA FC-4 Add Button Fix

Fixes the "Click here to add Detail of Activity/Project" button on the FCRA
FC-4 form (`https://fcraonline.gov.in/fc-4`) when a long activity/project
list pushes it off-screen or clips it out of view.

What it does on that page:
- Makes any container that cuts the button off scrollable, so you can
  scroll down to it.
- Adds a floating "+ Add Activity/Project" button in the bottom-right
  corner that scrolls to and clicks the real button for you, as a backup
  if the layout fix alone doesn't do it.

## Install

### 1. Download and unzip

1. On this GitHub page, click the green **Code** button.
2. Click **Download ZIP**.
3. Unzip the downloaded file. You get a folder named
   `fcra_add_button_chrome_extension-main`.

<img src="docs/images/download-zip.png" alt="GitHub Code menu with Download ZIP highlighted at the bottom" width="440">

Keep the unzipped folder somewhere permanent. Chrome loads the extension from
it, so deleting or moving it breaks the extension.

### 2. Load it in Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top-right toggle).
3. Click **Load unpacked**.
4. Select the unzipped folder, the one that contains `manifest.json`.
5. Open `https://fcraonline.gov.in/fc-4`, or refresh it if it is already open.
   Save your work before refreshing.

## Sharing with others

Send them the link to this page and have them follow the steps above. No
Chrome Web Store listing is required.
