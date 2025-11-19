# Inventory Demand Forecasting MVP Cost Analysis Estimate Report

## Service Overview

Inventory Demand Forecasting MVP is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region deployment
- Development/MVP usage patterns with moderate traffic
- No reserved capacity or savings plans applied
- DynamoDB on-demand billing mode for simplicity
- Lambda functions with Node.js 18.x runtime
- API Gateway REST API (not HTTP API)
- No data transfer costs between services in same region
- CloudWatch logs and monitoring included in base service costs

## Limitations and Exclusions

- Data transfer costs between regions
- CloudWatch detailed monitoring costs
- AWS CDK deployment costs (minimal)
- Development tools and IDE costs
- Third-party library licensing costs
- SSL certificate costs (using AWS managed certificates)
- Route 53 DNS costs
- S3 costs for CDK deployment artifacts (minimal)
- IAM service costs (free)
- VPC costs (using default VPC)

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| AWS Lambda | Requests | request | $0.0000002 | 1M requests and 400,000 GB-seconds per month free for first 12 months |
| AWS Lambda | Compute Tier1 | GB-second (first 6B GB-seconds) | $0.0000166667 | 1M requests and 400,000 GB-seconds per month free for first 12 months |
| AWS Lambda | Compute Tier2 | GB-second (next 9B GB-seconds) | $0.0000150000 | 1M requests and 400,000 GB-seconds per month free for first 12 months |
| AWS Lambda | Compute Tier3 | GB-second (over 15B GB-seconds) | $0.0000133334 | 1M requests and 400,000 GB-seconds per month free for first 12 months |
| Amazon API Gateway | Requests Tier1 | request (first 333M requests/month) | $0.0000035 | No free tier for API Gateway |
| Amazon API Gateway | Requests Tier2 | request (next 667M requests/month) | $0.0000028 | No free tier for API Gateway |
| Amazon API Gateway | Requests Tier3 | request (next 19B requests/month) | $0.0000238 | No free tier for API Gateway |
| Amazon API Gateway | Requests Tier4 | request (over 20B requests/month) | $0.0000151 | No free tier for API Gateway |
| Amazon DynamoDB | Read Requests | read request unit | $0.000000125 | 25 GB storage free permanently, 2.5M read requests and 1M write requests free for first 12 months |
| Amazon DynamoDB | Write Requests | write request unit | $0.000000625 | 25 GB storage free permanently, 2.5M read requests and 1M write requests free for first 12 months |
| Amazon DynamoDB | Storage Free | GB-month (first 25 GB) | $0.00 | 25 GB storage free permanently, 2.5M read requests and 1M write requests free for first 12 months |
| Amazon DynamoDB | Storage Paid | GB-month (beyond 25 GB) | $0.25 | 25 GB storage free permanently, 2.5M read requests and 1M write requests free for first 12 months |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | 4 Lambda functions with varying memory and execution patterns (Low Usage: 10,000 requests/month, 50,000 GB-seconds, Medium Usage: 100,000 requests/month, 500,000 GB-seconds, High Usage: 1,000,000 requests/month, 5,000,000 GB-seconds) | Low: $0.002 + $0.83 = $0.83, Medium: $0.02 + $8.33 = $8.35, High: $0.20 + $83.33 = $83.53 (before free tier) | $2.85 - $28.50 |
| Amazon API Gateway | REST API with multiple endpoints for inventory management (Low Usage: 10,000 API requests/month, Medium Usage: 100,000 API requests/month, High Usage: 1,000,000 API requests/month) | Low: $0.035, Medium: $0.35, High: $3.50 | $0.35 - $35.00 |
| Amazon DynamoDB | 3 tables with on-demand billing for products, sales, and forecasts (Low Usage: 100,000 reads, 20,000 writes, 5 GB storage/month, Medium Usage: 1,000,000 reads, 200,000 writes, 15 GB storage/month, High Usage: 10,000,000 reads, 2,000,000 writes, 50 GB storage/month) | Low: $0.0125 + $0.0125 + $0 = $0.025, Medium: $0.125 + $0.125 + $0 = $0.25, High: $1.25 + $1.25 + $6.25 = $8.75 (before free tier) | $1.25 - $62.50 |
| **Total** | **All services** | **Sum of all calculations** | **$4.45/month** |

### Free Tier

Free tier information by service:
- **AWS Lambda**: 1M requests and 400,000 GB-seconds per month free for first 12 months
- **Amazon API Gateway**: No free tier for API Gateway
- **Amazon DynamoDB**: 25 GB storage free permanently, 2.5M read requests and 1M write requests free for first 12 months

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | $1/month | $2/month | $5/month |
| Amazon API Gateway | $0/month | $0/month | $0/month |
| Amazon DynamoDB | $0/month | $1/month | $2/month |

### Key Cost Factors

- **AWS Lambda**: 4 Lambda functions with varying memory and execution patterns
- **Amazon API Gateway**: REST API with multiple endpoints for inventory management
- **Amazon DynamoDB**: 3 tables with on-demand billing for products, sales, and forecasts

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| AWS Lambda | $2.85 |
| Amazon API Gateway | $0.35 |
| Amazon DynamoDB | $1.25 |
| **Total Monthly Cost** | **$4** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $4/mo | $4/mo | $4/mo | $4/mo |
| Moderate | $4/mo | $4/mo | $5/mo | $7/mo |
| Rapid | $4/mo | $5/mo | $7/mo | $12/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- CloudWatch detailed monitoring costs
- AWS CDK deployment costs (minimal)
- Development tools and IDE costs
- Third-party library licensing costs
- SSL certificate costs (using AWS managed certificates)
- Route 53 DNS costs
- S3 costs for CDK deployment artifacts (minimal)
- IAM service costs (free)
- VPC costs (using default VPC)

### Recommendations

#### Immediate Actions

- Start with DynamoDB on-demand billing for unpredictable MVP traffic patterns
- Use Lambda free tier effectively by optimizing function memory allocation
- Implement API Gateway caching to reduce backend Lambda invocations
- Monitor CloudWatch metrics to understand actual usage patterns
- Consider API Gateway HTTP API instead of REST API for 70% cost savings if features allow



## Cost Optimization Recommendations

### Immediate Actions

- Start with DynamoDB on-demand billing for unpredictable MVP traffic patterns
- Use Lambda free tier effectively by optimizing function memory allocation
- Implement API Gateway caching to reduce backend Lambda invocations

### Best Practices

- Regularly review costs with AWS Cost Explorer
- Consider reserved capacity for predictable workloads
- Implement automated scaling based on demand

## Conclusion

By following the recommendations in this report, you can optimize your Inventory Demand Forecasting MVP costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
