# Using Power BI

Power BI is for analysis: trends over time, not real-time numbers. See
[Create Custom Reports](custom-reports.md) for the other options. Power BI's
semantic model is available on Enterprise subscriptions only.

## The semantic model

Your Shipper data reaches Power BI through a **semantic model** called
`ShipperXL-Datamart`. It already holds the tables, the relationships between them and the
calculations (measures), built from your ShipperXL database. You don't change the
model. You build reports on top of it, and every report you make uses the same
numbers.

![[power-bi-how-it-fits.svg|700]]

## Two ways to connect

- **As a guest in our Power BI (recommended):** we invite your work email to Hurkin's
  Power BI, assign you a license and give your company its own workspace with
  `ShipperXL-Datamart` in it. Nothing to install: you work in your browser. See
  [Join Our Power BI as a Guest](power-bi-guest.md), then
  [Create a Power BI Report](power-bi-create-report.md).
- **With your own Power BI:** you use your company's Power BI license and open the
  model in Power BI Desktop. See below.

## Use your own Power BI

### You need

- [Power BI Desktop](https://powerbi.microsoft.com/desktop/). You can also publish
  to the [Power BI service](https://app.powerbi.com), which needs a Microsoft 365
  subscription and lets you share reports, build dashboards and mobile views, and
  refresh data on a schedule.
- An API-KEY, which you can get from [support@shipperxl.com](mailto:support@shipperxl.com).
  It also decides which database you connect to.
- The [ShipperXL-Datamart template](https://hurkinapps.blob.core.windows.net/apps/downloads/ShipperXL-Datamart.pbit).
  It holds the model and a Diagnostics page, but no data until you connect.

### Connect

1. Open `ShipperXL-Datamart.pbit` in Power BI Desktop.
2. Power BI asks for the template's parameters:
   - **API_KEY:** your API-KEY
   - **BASE_URL:** `https://api.shipperxl.com/api/`
3. Click **Load**.
4. If Power BI asks how to connect to the web address, choose **Anonymous** and click
   **Connect**. Your API-KEY is sent with every request, so no sign-in is needed.
5. When the data has loaded, choose **File > Save as** and save it with your company's
   name, such as `ACME.pbix`. Keep this file to yourself: it holds your data and your
   API-KEY.

To change the key later, choose **Transform data > Edit parameters**, then
**Apply changes**.

## Good to know

This is powerful and somewhat complicated:

- Double-check your numbers before you trust them.
- Focus on why you want the data. What decision are you trying to make?
- Data is refreshed as often as you like, but isn't real-time.
- It is meant for watching trends over time.
- It can forecast the future, but only as well as the data you have given it.

## Related

[Join Our Power BI as a Guest](power-bi-guest.md) ·
[Create a Power BI Report](power-bi-create-report.md) ·
[Create Custom Reports](custom-reports.md) ·
[Using Report Builder](report-builder.md)
