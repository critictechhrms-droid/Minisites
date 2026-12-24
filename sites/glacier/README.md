# Digital Identity

This is the editable template used by the standalone mini sites. Open index.html in a modern browser or serve the folder using any static host.

## Configure

Edit profile.js to replace the sample company, phone, email, website, address, biography, project links and canonical URL. Set bookingUrl to a calendar booking link for direct booking. An empty bookingUrl opens an email request.

Replace assets/identity.svg with your own mark. Each mini site has its own copy of profile.js and assets.

## Design

catalog.js defines the available titles, themes and layouts. compositions.js defines the individual page structures. scenes.css styles their visual elements. styles.css and collection.css contain the base interface and palettes. Google Fonts load online with system fallbacks.

QR codes are generated locally in the browser. Sharing opens the current site URL. When opening a local file, set the canonical URL in profile.js to the published address so QR and sharing work.

## Hosting

Upload the entire folder to a static host or GitHub Pages. Keep all files and the assets directory together. No build step is needed.

## QR license

The bundled encoder is derived from QRCode for JavaScript by Kazuhiko Arase, distributed with qrcode-terminal. License notices are in assets/.
