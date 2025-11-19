# AWS Architecture Diagrams - Inventory Demand Forecasting MVP

This document provides an overview of the AWS architecture diagrams generated for the inventory demand forecasting MVP system.

## Generated Diagrams

### 1. Main Architecture Overview
**File:** `inventory-forecasting-main-architecture.png`
**Description:** High-level AWS architecture showing the complete system components including:
- React frontend (local development)
- API Gateway for REST endpoints
- Lambda functions for business logic
- DynamoDB tables for data storage
- CloudWatch for monitoring

### 2. Data Flow Architecture
**File:** `demand-forecasting-data-flow.png`
**Description:** Detailed data flow diagram illustrating:
- Data input sources (CSV import, manual entry)
- Processing pipeline through Lambda functions
- Storage in DynamoDB tables
- Output generation for business intelligence

### 3. CDK Deployment Architecture
**File:** `cdk-deployment-architecture.png`
**Description:** Infrastructure deployment view showing:
- Developer environment setup
- CDK CLI deployment process
- AWS resource provisioning
- Security and monitoring components

### 4. Security Architecture
**File:** `security-architecture.png`
**Description:** Security-focused architecture highlighting:
- API Gateway security (CORS, API keys, rate limiting)
- IAM roles and least privilege access
- DynamoDB encryption at rest
- CloudTrail audit logging
- CloudWatch security monitoring

### 5. Forecasting Algorithm Workflow
**File:** `forecasting-algorithm-workflow.png`
**Description:** Detailed workflow of the demand forecasting algorithm:
- Historical data retrieval (90 days)
- Weekly data aggregation
- Moving average calculations (4, 8, 12 weeks)
- Seasonality detection
- 30-day forecast generation
- Confidence interval calculations

## Architecture Highlights

### Serverless Design
- **API Gateway**: RESTful API endpoints with built-in security
- **Lambda Functions**: Serverless compute for all business logic
- **DynamoDB**: NoSQL database with automatic scaling

### Security Features
- API key authentication
- CORS configuration for local development
- IAM roles with least privilege access
- Encryption at rest for all data
- Comprehensive audit logging

### Monitoring & Observability
- CloudWatch Logs for all Lambda functions
- CloudWatch Metrics for performance monitoring
- CloudTrail for audit and compliance

### Development Workflow
- Local React development server
- CDK for infrastructure as code
- Single stack deployment for simplicity

## Technical Specifications

### Lambda Functions
1. **Product Management** (Node.js 18.x, 256MB, 30s timeout)
2. **Sales Management** (Node.js 18.x, 256MB, 30s timeout)
3. **Demand Forecasting** (Node.js 18.x, 512MB, 60s timeout)
4. **Data Import/Export** (Node.js 18.x, 512MB, 300s timeout)

### DynamoDB Tables
1. **inventory-products**: Product catalog and inventory data
2. **sales-history**: Historical sales transactions
3. **demand-forecasts**: Generated forecasts and predictions

### Forecasting Algorithm
- **Method**: Simple Moving Average with seasonal adjustments
- **Data Window**: 90 days of historical sales data
- **Forecast Horizon**: 30 days ahead
- **Confidence Intervals**: Based on historical accuracy metrics

## Future Enhancements
- Advanced forecasting algorithms (ARIMA, exponential smoothing)
- Machine learning integration with Amazon Bedrock
- Real-time inventory updates
- Multi-location support
- Advanced analytics and reporting

---
*Generated on: November 19, 2025*
*Project: Inventory Demand Forecasting MVP*
