# Screenshots Directory

This directory contains visual assets and screenshots of the Cloud Cost Optimization Dashboard.

## Available Screenshots

1. **`dashboard-overview.png`**
   *Description*: The main landing page showing the high-level cost summary, current month spend, forecasted spend, and a trend chart.
2. **`cost-explorer.png`**
   *Description*: Detailed breakdown of costs by AWS Service and AWS Region.
3. **`charts-gallery.png`**
   *Description*: A showcase of the various Recharts implementations (Bar charts, Donut charts, Line graphs) used throughout the app.
4. **`budget-alerts.png`**
   *Description*: The configuration page for setting monthly budget limits and viewing triggered SNS alerts.
5. **`optimization-recommendations.png`**
   *Description*: The core engine UI highlighting potential savings from unused EC2 instances, idle EIPs, and unattached EBS volumes.
6. **`reports-page.png`**
   *Description*: Interface for generating and exporting daily, weekly, and monthly cost reports in PDF and CSV formats.
7. **`login-page.png`**
   *Description*: The JWT-secured login interface.
8. **`mobile-responsive-view.png`**
   *Description*: Demonstration of the dashboard's fluid layout on a mobile device form factor.

## How to Add Screenshots

1. Run the frontend application locally (`npm run dev`).
2. Navigate through the application and capture high-resolution images of the listed views.
3. Save the images in this directory (`screenshots/`) matching the filenames listed above.
4. Update the main `README.md` to reference these images using standard markdown syntax:
   `![Dashboard Overview](./screenshots/dashboard-overview.png)`
