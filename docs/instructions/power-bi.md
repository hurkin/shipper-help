# Using Power BI

Power BI is for analysis: trends over time, not real-time numbers. See
[Create Custom Reports](custom-reports.md) for the other options. Power BI's
semantic model is available on Enterprise subscriptions only.

## The semantic model

Your Shipper data reaches Power BI through a **semantic model** called
`SemanticModel`. It already holds the tables, the relationships between them and the
calculations (measures), built from your ShipperXL database. You don't change the
model. You build reports on top of it, and every report you make uses the same
numbers.

![[power-bi-how-it-fits.svg|700]]

## Two ways to connect

- **As a guest in our Power BI (recommended):** we invite your work email to Hurkin's
  Power BI, assign you a license and give your company its own workspace with
  `SemanticModel` in it. Nothing to install: you work in your browser. See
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
- Your database code.
- An API-KEY which you can obtain by contacting [support@shipperxl.com](mailto:support@shipperxl.com)
- This [sample file](https://hurkinapps.blob.core.windows.net/apps/downloads/SemanticModel.pbix).

### Connect

1. Save the sample file with your database's name, such as `ACME.pbix`.
2. Open it in Power BI Desktop.
3. Choose **Transform data > Edit parameters**.

   ![[power-bi-edit-parameters.png|300]]
4. Enter your database as the **Instance** and enter your API-KEY, and click **OK**.

   ![[power-bi-instance.png|500]]
5. Click **Apply changes**.

   ![[power-bi-apply-changes.png|500]]
6. When connecting, choose Anonymous.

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
