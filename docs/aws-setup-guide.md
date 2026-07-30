# AWS Setup Guide

To fully utilize the Cloud Cost Optimization Dashboard, it must be granted permissions to read cost metrics and inspect infrastructure metadata in your AWS account. This guide covers the required AWS setup.

## 1. Create IAM Policy

First, we create a policy that grants the principle of least privilege required by the dashboard.

1. Log into the AWS Management Console.
2. Navigate to **IAM (Identity and Access Management)** > **Policies**.
3. Click **Create policy**.
4. Select the **JSON** tab and paste the contents of `aws/iam-policy.json` (located in this repository).
5. Click **Next**, name the policy `CloudCostDashboardPolicy`, and click **Create policy**.

## 2. Create IAM User and Generate Keys

1. Navigate to **IAM** > **Users** > **Add users**.
2. Name the user `cloud-cost-dashboard-svc`.
3. Select **Attach policies directly**.
4. Search for and select the `CloudCostDashboardPolicy` created in Step 1.
5. Click **Next** and **Create user**.
6. Open the newly created user, go to the **Security credentials** tab.
7. Under **Access keys**, click **Create access key**.
8. Select **Application running outside AWS**.
9. Save the **Access Key ID** and **Secret Access Key**. 
   *(Crucial: You will not be able to view the secret key again. Add these to your backend `.env` file.)*

## 3. Enable AWS Cost Explorer

If Cost Explorer is not already enabled on your account:
1. Navigate to **AWS Cost Management** > **Cost Explorer**.
2. Click **Enable Cost Explorer**.
3. *Note: It can take up to 24 hours for AWS to populate your cost data after enabling this service.*

## 4. Setup SNS and Lambda for Budget Alerts (Automated)

The dashboard provides budget monitoring and alert forwarding. We use AWS CloudFormation to provision this automatically.

1. Navigate to **CloudFormation**.
2. Click **Create stack** > **With new resources (standard)**.
3. Select **Upload a template file** and upload `aws/cloudformation-template.yaml`.
4. Click **Next**.
5. Enter a Stack Name (e.g., `CloudCostAlertsStack`).
6. Fill in the parameters:
   - `AlertEmail`: Your email to receive critical alerts.
   - `BudgetAmount`: Your monthly budget threshold.
   - `Environment`: `production`.
7. Click **Next** through the options, check the acknowledgment box for IAM resource creation, and click **Submit**.
8. **Action Required**: Check the inbox of the `AlertEmail` you provided and confirm the SNS subscription.

## 5. Security Best Practices

- **Never commit access keys to version control**. Always use `.env` files and ensure they are listed in `.gitignore`.
- **Key Rotation**: Rotate the IAM Access Keys every 90 days via the IAM Console.
- **Least Privilege**: If you do not intend to use a specific optimization strategy (e.g., RDS analysis), you can safely remove the RDS actions from the IAM policy.
- **Resource Tagging**: Ensure all resources provisioned via the dashboard's CloudFormation template include tags (e.g., `Project: CloudCostDashboard`) for easier auditing.
