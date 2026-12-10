# Create a Power BI Report

A report is a set of pages of charts, tables and filters built on `ShipperXL-Datamart`.
You pick fields from the model and Power BI does the math. These steps use Power BI
in your browser as a [guest in our Power BI](power-bi-guest.md). Enterprise
subscriptions only.

## Start a report

1. Open Power BI with the guest link from
   [Join Our Power BI as a Guest](power-bi-guest.md) and go to your company's workspace.
2. On **ShipperXL-Datamart**, click **…** (More options).
3. Choose **Create report**.

   ![[power-bi-create-report.svg|600]]

You can also open ShipperXL-Datamart and choose **Create a report > Start from scratch**.
**Auto-create** builds a quick starter report you can then edit.

## The report editor

![[power-bi-report-editor.svg|700]]

1. **Data:** the model's tables and fields. Tick a field to add it to the selected
   visual, or drag it onto the canvas. Fields with Σ or a calculator icon are numbers
   and measures; the rest are things to group by, such as customer, item or month.
2. **Visualizations:** choose the visual type (bar, line, table, card, map, slicer)
   and which field goes on each axis, legend or value.
3. **Filters:** limit one visual, the page or the whole report, for example to
   one year or one customer.
4. **Canvas:** your visuals. Drag to move and resize. Add pages with **+** at the
   bottom.
5. **Save**.

## Build your first visual

For example, weight shipped each month:

1. Click an empty spot on the canvas.
2. In **Data**, tick a date field such as **Month**, then a weight measure. Power BI
   makes a chart.
3. In **Visualizations**, pick **Clustered column chart** if it chose something else.
4. To split it by customer, drag a customer name field to **Legend**.
5. To let people pick a year, click an empty spot, choose **Slicer** in
   Visualizations and tick **Year**.

Table and field names in your model may differ from these examples. Search the
**Data** pane to find them.

## Save and share

1. Click **Save**, enter a name and choose your company's workspace.

   ![[power-bi-save-report.svg|600]]
2. The report appears in the workspace next to ShipperXL-Datamart. Everyone with access to
   the workspace can open it.
3. To show it to someone else, use **Share** at the top of the report. They need
   access through us: ask [support@shipperxl.com](mailto:support@shipperxl.com).
4. To pin a visual to a dashboard, hover over it and click the pin.

Hurkin refreshes ShipperXL-Datamart on a schedule, so the data isn't real-time. Your
reports show the latest refresh when you open them.

## Power BI Desktop (advanced)

If you prefer Power BI Desktop:

1. Sign in to Power BI Desktop (top right) with your guest work email.
2. Choose **Get data > Power BI semantic models** and pick ShipperXL-Datamart from your
   company's workspace.
3. Build the report, then **Publish** it to the same workspace.

Desktop sometimes signs a guest in to their own organization and won't list
ShipperXL-Datamart. In that case, use the browser, or contact
[support@shipperxl.com](mailto:support@shipperxl.com).

## Tips

- Start from the decision you want to make, then pick the few numbers that answer it.
- Check new totals against the same numbers in Shipper before you rely on them.
- Keep one topic per page. Use filters instead of copying the same visual.

## Related

[Using Power BI](power-bi.md) · [Join Our Power BI as a Guest](power-bi-guest.md) ·
[Create Custom Reports](custom-reports.md)
