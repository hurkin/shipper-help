# Install ShipperXL Desktop

**The [web app](https://app.shipperxl.com) is now our primary app,** with nothing to
install. ShipperXL Desktop, our Windows app, still works on the same live data, so you can
move over at your own pace. It won't get further updates or fixes, so if something in
Desktop isn't working, use the web app for it. If you need something that is only in
Desktop, tell us at [support@shipperxl.com](mailto:support@shipperxl.com).

To install ShipperXL Desktop:

- Requires Windows 10 or 11.
- You must be signed in to Windows as an administrator to install it.

[Download ShipperXL Desktop](https://hurkinapps.blob.core.windows.net/apps/prod/Hurkin.Shipper.Client.Setup.msi)

If your copy isn't the latest version, it asks to update the next time you start it or
sign in.

## The web application

The web app works on the same database as the desktop app, so you can work in
either. Sign in at [https://app.shipperxl.com](https://app.shipperxl.com) with the same
email and password. See [Getting around the web app](getting-started.md?id=getting-around-the-web-app).

## Troubleshooting

- **Nothing happens when you open the app.** Your profile files may be damaged.
  Open `%appdata%\..\Local\HURKIN_Software`, delete the folders and files there,
  and try again.
- **"The system cannot find the file specified. (Exception from HRESULT:
  0x80070002)" on the home page.** Install the
  [Microsoft Edge WebView2 runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/#download-section).

See also: [Test Versions](test-versions.md).
