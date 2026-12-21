Third-party browser libraries, copied here from the official npm packages so the site
doesn't load code from another server at run time.

esp-web-tools 10.5.2  (ESPHome)            Apache License 2.0, see esp-web-tools-10.5.2/LICENSE.txt
  Files: the package's dist/web folder, unchanged.
esptool-js 0.7.1      (Espressif Systems)  Apache License 2.0, see esptool-js-0.7.1/LICENSE.txt
  File: the package's bundle.js, unchanged. It includes pako 2.1.0 (MIT and Zlib licenses).

To update one: download the new version with "npm pack <name>@<version>", copy the same files
into a new folder named with the new version, and change the paths in husk-os/index.html.
