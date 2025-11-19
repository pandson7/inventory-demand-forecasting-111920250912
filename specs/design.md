# Technical Design Document

## Introduction

This document outlines the technical architecture and design decisions for the inventory demand forecasting MVP. The system will be built using AWS services with a React frontend and Node.js backend, following a serverless architecture pattern.

## System Architecture

### High-Level Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Web     │    │   API Gateway   │    │   Lambda        │
│   Frontend      │◄──►│   REST API      │◄──►│   Functions     │
│   (Local Host)  │    │                 │    │   (Node.js)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                        │
                                                        ▼
                                               ┌─────────────────┐
                                               │   DynamoDB      │
                                               │   Tables        │
                                               └─────────────────┘
```

### Component Overview

1. **Frontend**: React application hosted locally for development
2. **API Layer**: AWS API Gateway for REST endpoints
3. **Business Logic**: AWS Lambda functions using Node.js runtime
4. **Data Storage**: DynamoDB for all data persistence
5. **Infrastructure**: AWS CDK for deployment

## Data Model

### DynamoDB Tables

#### Products Table
```
Table Name: inventory-products
Partition Key: productId (String)
Attributes:
- productId: String (SKU)
- name: String
- category: String
- currentStock: Number
- reorderPoint: Number
- unitCost: Number
- supplier: String
- createdAt: String (ISO timestamp)
- updatedAt: String (ISO timestamp)
```

#### Sales Table
```
Table Name: sales-history
Partition Key: productId (String)
Sort Key: saleDate (String - YYYY-MM-DD)
Attributes:
- productId: String
- saleDate: String
- quantitySold: Number
- revenue: Number
- createdAt: String (ISO timestamp)
```

#### Forecasts Table
```
Table Name: demand-forecasts
Partition Key: productId (String)
Sort Key: forecastDate (String - YYYY-MM-DD)
Attributes:
- productId: String
- forecastDate: String
- predictedDemand: Number
- confidenceInterval: Object {lower: Number, upper: Number}
- generatedAt: String (ISO timestamp)
- forecastMethod: String
```

## API Design

### REST Endpoints

#### Product Management
- `GET /api/products` - List all products
- `GET /api/products/{productId}` - Get product details
- `POST /api/products` - Create new product
- `PUT /api/products/{productId}` - Update product
- `DELETE /api/products/{productId}` - Delete product

#### Sales Management
- `GET /api/sales/{productId}` - Get sales history for product
- `POST /api/sales` - Record new sales data
- `GET /api/sales/summary` - Get sales summary statistics

#### Forecasting
- `POST /api/forecasts/{productId}` - Generate demand forecast
- `GET /api/forecasts/{productId}` - Get existing forecasts
- `GET /api/recommendations` - Get reorder recommendations

#### Data Management
- `POST /api/import/products` - Import product data from CSV
- `POST /api/import/sales` - Import sales data from CSV
- `GET /api/export/products` - Export product data to CSV
- `GET /api/export/sales` - Export sales data to CSV

## Forecasting Algorithm

### Simple Moving Average Implementation
For the MVP, we'll implement a basic forecasting algorithm:

1. **Data Preparation**: Aggregate daily sales data into weekly periods
2. **Trend Analysis**: Calculate moving averages over 4, 8, and 12-week periods
3. **Seasonality Detection**: Identify weekly patterns in sales data
4. **Forecast Generation**: Use weighted moving average with seasonal adjustments
5. **Confidence Intervals**: Calculate based on historical forecast accuracy

### Algorithm Steps
```
1. Retrieve last 90 days of sales data
2. Calculate weekly sales totals
3. Compute 4-week moving average
4. Detect seasonal patterns (if sufficient data)
5. Generate 30-day forecast with confidence intervals
6. Store forecast results in DynamoDB
```

## Lambda Functions

### Core Functions

#### ProductService
- **Function**: product-management
- **Runtime**: Node.js 18.x
- **Memory**: 256 MB
- **Timeout**: 30 seconds
- **Purpose**: Handle CRUD operations for products

#### SalesService
- **Function**: sales-management
- **Runtime**: Node.js 18.x
- **Memory**: 256 MB
- **Timeout**: 30 seconds
- **Purpose**: Process sales data and update inventory

#### ForecastService
- **Function**: demand-forecasting
- **Runtime**: Node.js 18.x
- **Memory**: 512 MB
- **Timeout**: 60 seconds
- **Purpose**: Generate demand forecasts and recommendations

#### DataService
- **Function**: data-import-export
- **Runtime**: Node.js 18.x
- **Memory**: 512 MB
- **Timeout**: 300 seconds
- **Purpose**: Handle CSV import/export operations

## Security Considerations

### API Security
- API Gateway with API keys for basic authentication
- CORS configuration for local frontend development
- Input validation and sanitization in all Lambda functions
- Rate limiting on API endpoints

### Data Security
- DynamoDB encryption at rest enabled
- IAM roles with least privilege access
- No sensitive data stored in plain text
- Audit logging for all data modifications

## Performance Considerations

### DynamoDB Optimization
- Efficient partition key design to avoid hot partitions
- Global Secondary Indexes for query patterns
- On-demand billing for cost optimization during development

### Lambda Optimization
- Connection pooling for DynamoDB clients
- Minimal cold start impact with lightweight dependencies
- Appropriate memory allocation based on function complexity

## Deployment Strategy

### CDK Infrastructure
- Single CDK stack for all AWS resources
- Environment-specific configuration
- Automated resource cleanup capabilities

### Development Workflow
1. Local React development server
2. CDK deployment to AWS
3. API testing with local frontend
4. No CI/CD pipeline for MVP simplicity

## Monitoring and Logging

### CloudWatch Integration
- Lambda function logs and metrics
- API Gateway access logs
- DynamoDB performance metrics
- Custom business metrics for forecast accuracy

### Error Handling
- Structured error responses from API
- Retry logic for transient failures
- Graceful degradation when services unavailable

## Future Enhancements

### Phase 2 Considerations
- Advanced forecasting algorithms (ARIMA, exponential smoothing)
- Machine learning integration with Amazon Bedrock
- Real-time inventory updates
- Multi-location support
- Advanced analytics and reporting
