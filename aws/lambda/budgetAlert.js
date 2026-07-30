const AWS = require('aws-sdk');
const sns = new AWS.SNS();

/**
 * AWS Lambda Handler for processing budget threshold alerts
 * and forwarding formatted messages to an SNS topic.
 * 
 * Triggered by: CloudWatch / AWS Budgets notifications
 */
exports.handler = async (event, context) => {
    console.log('Received event:', JSON.stringify(event, null, 2));

    try {
        // Extract SNS topic ARN from environment
        const snsTopicArn = process.env.SNS_TOPIC_ARN;
        if (!snsTopicArn) {
            throw new Error('SNS_TOPIC_ARN environment variable is missing.');
        }

        // Process incoming records (assuming event from SNS or CloudWatch Event)
        for (const record of event.Records) {
            let messageBody = record.Sns ? record.Sns.Message : JSON.stringify(record);
            let parsedMessage;
            
            try {
                parsedMessage = JSON.parse(messageBody);
            } catch (e) {
                parsedMessage = { raw: messageBody };
            }

            // Determine threshold level and format message
            const { threshold, budgetAmount, actualAmount, currency = 'USD' } = extractBudgetDetails(parsedMessage);
            
            const subject = `[URGENT] Cloud Cost Alert: ${threshold}% Budget Threshold Reached!`;
            const message = `
Cloud Cost Dashboard Alert
===========================

Your AWS account has reached ${threshold}% of its monthly allocated budget.

Budget Details:
---------------
Allocated Budget: ${budgetAmount} ${currency}
Current Spend:    ${actualAmount} ${currency}
Threshold Crossed: ${threshold}%

Please review your dashboard and consider implementing the recommended cost optimization strategies to avoid overages.

Dashboard URL: https://cloud-cost-dashboard.example.com

-- 
Cloud Cost Optimization Dashboard Automated Alerts
            `.trim();

            console.log(`Publishing alert to SNS: ${subject}`);
            
            const params = {
                Message: message,
                Subject: subject,
                TopicArn: snsTopicArn
            };

            await sns.publish(params).promise();
            console.log('Successfully published alert to SNS.');
        }

        return {
            statusCode: 200,
            body: JSON.stringify('Successfully processed budget alerts.')
        };
    } catch (error) {
        console.error('Error processing budget alert:', error);
        return {
            statusCode: 500,
            body: JSON.stringify('Error processing budget alerts.')
        };
    }
};

/**
 * Helper function to parse standard AWS Budget notification payload
 */
function extractBudgetDetails(message) {
    // Default fallback values
    let threshold = 'Unknown';
    let budgetAmount = 'N/A';
    let actualAmount = 'N/A';

    // Parse AWS Budgets standard format if available
    if (message.NotificationType && message.BudgetLimit && message.ActualAmount) {
        threshold = message.Threshold ? message.Threshold.toString() : 'Unknown';
        budgetAmount = message.BudgetLimit.Amount;
        actualAmount = message.ActualAmount.Amount;
    } else if (message.AlarmName) {
        // Fallback for generic CloudWatch alarms
        if (message.AlarmName.includes('50')) threshold = '50';
        else if (message.AlarmName.includes('75')) threshold = '75';
        else if (message.AlarmName.includes('90')) threshold = '90';
        else if (message.AlarmName.includes('100')) threshold = '100';
    }

    return { threshold, budgetAmount, actualAmount };
}
