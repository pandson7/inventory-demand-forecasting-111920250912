import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class InventoryDemandForecastingStack111920250912 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const suffix = '111920250912';

    // DynamoDB Tables
    const productsTable = new dynamodb.Table(this, `ProductsTable${suffix}`, {
      tableName: `inventory-products-${suffix}`,
      partitionKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    const salesTable = new dynamodb.Table(this, `SalesTable${suffix}`, {
      tableName: `sales-history-${suffix}`,
      partitionKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'saleDate', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    const forecastsTable = new dynamodb.Table(this, `ForecastsTable${suffix}`, {
      tableName: `demand-forecasts-${suffix}`,
      partitionKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'forecastDate', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Lambda Functions
    const productFunction = new lambda.Function(this, `ProductFunction${suffix}`, {
      functionName: `product-management-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand, PutCommand, UpdateCommand, DeleteCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.PRODUCTS_TABLE;

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const { httpMethod, pathParameters, body } = event;
    
    switch (httpMethod) {
      case 'GET':
        if (pathParameters?.productId) {
          const result = await docClient.send(new GetCommand({
            TableName: TABLE_NAME,
            Key: { productId: pathParameters.productId }
          }));
          return { statusCode: 200, headers, body: JSON.stringify(result.Item || {}) };
        } else {
          const result = await docClient.send(new ScanCommand({ TableName: TABLE_NAME }));
          return { statusCode: 200, headers, body: JSON.stringify(result.Items || []) };
        }
      
      case 'POST':
        const newProduct = JSON.parse(body);
        newProduct.createdAt = new Date().toISOString();
        newProduct.updatedAt = new Date().toISOString();
        await docClient.send(new PutCommand({
          TableName: TABLE_NAME,
          Item: newProduct
        }));
        return { statusCode: 201, headers, body: JSON.stringify(newProduct) };
      
      case 'PUT':
        const updatedProduct = JSON.parse(body);
        updatedProduct.updatedAt = new Date().toISOString();
        await docClient.send(new PutCommand({
          TableName: TABLE_NAME,
          Item: updatedProduct
        }));
        return { statusCode: 200, headers, body: JSON.stringify(updatedProduct) };
      
      case 'DELETE':
        await docClient.send(new DeleteCommand({
          TableName: TABLE_NAME,
          Key: { productId: pathParameters.productId }
        }));
        return { statusCode: 204, headers, body: '' };
      
      default:
        return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
    }
  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: error.message }) };
  }
};
      `),
      environment: {
        PRODUCTS_TABLE: productsTable.tableName,
      },
    });

    const salesFunction = new lambda.Function(this, `SalesFunction${suffix}`, {
      functionName: `sales-management-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand, PutCommand, QueryCommand, UpdateCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const SALES_TABLE = process.env.SALES_TABLE;
const PRODUCTS_TABLE = process.env.PRODUCTS_TABLE;

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const { httpMethod, pathParameters, body } = event;
    
    switch (httpMethod) {
      case 'GET':
        if (pathParameters?.productId) {
          const result = await docClient.send(new QueryCommand({
            TableName: SALES_TABLE,
            KeyConditionExpression: 'productId = :productId',
            ExpressionAttributeValues: { ':productId': pathParameters.productId },
            ScanIndexForward: false
          }));
          return { statusCode: 200, headers, body: JSON.stringify(result.Items || []) };
        }
        break;
      
      case 'POST':
        const saleData = JSON.parse(body);
        saleData.createdAt = new Date().toISOString();
        
        // Record sale
        await docClient.send(new PutCommand({
          TableName: SALES_TABLE,
          Item: saleData
        }));
        
        // Update inventory
        const product = await docClient.send(new GetCommand({
          TableName: PRODUCTS_TABLE,
          Key: { productId: saleData.productId }
        }));
        
        if (product.Item) {
          const newStock = Math.max(0, product.Item.currentStock - saleData.quantitySold);
          await docClient.send(new UpdateCommand({
            TableName: PRODUCTS_TABLE,
            Key: { productId: saleData.productId },
            UpdateExpression: 'SET currentStock = :stock, updatedAt = :updated',
            ExpressionAttributeValues: {
              ':stock': newStock,
              ':updated': new Date().toISOString()
            }
          }));
        }
        
        return { statusCode: 201, headers, body: JSON.stringify(saleData) };
      
      default:
        return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
    }
  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: error.message }) };
  }
};
      `),
      environment: {
        SALES_TABLE: salesTable.tableName,
        PRODUCTS_TABLE: productsTable.tableName,
      },
    });

    const forecastFunction = new lambda.Function(this, `ForecastFunction${suffix}`, {
      functionName: `demand-forecasting-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      timeout: cdk.Duration.seconds(60),
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, QueryCommand, PutCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const SALES_TABLE = process.env.SALES_TABLE;
const FORECASTS_TABLE = process.env.FORECASTS_TABLE;
const PRODUCTS_TABLE = process.env.PRODUCTS_TABLE;

function calculateMovingAverage(data, periods) {
  if (data.length < periods) return null;
  const sum = data.slice(-periods).reduce((acc, val) => acc + val, 0);
  return sum / periods;
}

function generateForecast(salesData) {
  if (salesData.length < 7) {
    return { error: 'Insufficient data for forecasting. Need at least 7 days of sales history.' };
  }
  
  const quantities = salesData.map(s => s.quantitySold);
  const avg4 = calculateMovingAverage(quantities, 4) || 0;
  const avg7 = calculateMovingAverage(quantities, 7) || 0;
  const avg14 = calculateMovingAverage(quantities, Math.min(14, quantities.length)) || 0;
  
  const forecast = Math.round((avg4 * 0.5 + avg7 * 0.3 + avg14 * 0.2));
  const variance = quantities.reduce((acc, val) => acc + Math.pow(val - avg7, 2), 0) / quantities.length;
  const stdDev = Math.sqrt(variance);
  
  return {
    predictedDemand: forecast,
    confidenceInterval: {
      lower: Math.max(0, Math.round(forecast - stdDev)),
      upper: Math.round(forecast + stdDev)
    }
  };
}

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const { httpMethod, pathParameters } = event;
    
    if (httpMethod === 'POST' && pathParameters?.productId) {
      // Generate forecast
      const salesResult = await docClient.send(new QueryCommand({
        TableName: SALES_TABLE,
        KeyConditionExpression: 'productId = :productId',
        ExpressionAttributeValues: { ':productId': pathParameters.productId },
        ScanIndexForward: false,
        Limit: 90
      }));
      
      const forecast = generateForecast(salesResult.Items || []);
      
      if (forecast.error) {
        return { statusCode: 400, headers, body: JSON.stringify(forecast) };
      }
      
      const forecastData = {
        productId: pathParameters.productId,
        forecastDate: new Date().toISOString().split('T')[0],
        ...forecast,
        generatedAt: new Date().toISOString(),
        forecastMethod: 'moving_average'
      };
      
      await docClient.send(new PutCommand({
        TableName: FORECASTS_TABLE,
        Item: forecastData
      }));
      
      return { statusCode: 200, headers, body: JSON.stringify(forecastData) };
    }
    
    if (httpMethod === 'GET' && pathParameters?.productId) {
      // Get existing forecasts
      const result = await docClient.send(new QueryCommand({
        TableName: FORECASTS_TABLE,
        KeyConditionExpression: 'productId = :productId',
        ExpressionAttributeValues: { ':productId': pathParameters.productId },
        ScanIndexForward: false,
        Limit: 30
      }));
      return { statusCode: 200, headers, body: JSON.stringify(result.Items || []) };
    }
    
    if (httpMethod === 'GET' && event.path === '/api/recommendations') {
      // Get reorder recommendations
      const products = await docClient.send(new ScanCommand({ TableName: PRODUCTS_TABLE }));
      const recommendations = [];
      
      for (const product of products.Items || []) {
        if (product.currentStock <= product.reorderPoint) {
          recommendations.push({
            productId: product.productId,
            name: product.name,
            currentStock: product.currentStock,
            reorderPoint: product.reorderPoint,
            recommendedQuantity: Math.max(50, product.reorderPoint * 2),
            priority: product.currentStock === 0 ? 'HIGH' : 'MEDIUM'
          });
        }
      }
      
      recommendations.sort((a, b) => {
        if (a.priority === 'HIGH' && b.priority !== 'HIGH') return -1;
        if (b.priority === 'HIGH' && a.priority !== 'HIGH') return 1;
        return a.currentStock - b.currentStock;
      });
      
      return { statusCode: 200, headers, body: JSON.stringify(recommendations) };
    }
    
    return { statusCode: 404, headers, body: JSON.stringify({ error: 'Not found' }) };
  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: error.message }) };
  }
};
      `),
      environment: {
        SALES_TABLE: salesTable.tableName,
        FORECASTS_TABLE: forecastsTable.tableName,
        PRODUCTS_TABLE: productsTable.tableName,
      },
    });

    // Grant permissions
    productsTable.grantReadWriteData(productFunction);
    salesTable.grantReadWriteData(salesFunction);
    productsTable.grantReadWriteData(salesFunction);
    salesTable.grantReadData(forecastFunction);
    forecastsTable.grantReadWriteData(forecastFunction);
    productsTable.grantReadData(forecastFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, `InventoryApi${suffix}`, {
      restApiName: `inventory-api-${suffix}`,
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization'],
      },
    });

    // API Resources
    const productsResource = api.root.addResource('api').addResource('products');
    const productResource = productsResource.addResource('{productId}');
    const salesResource = api.root.getResource('api')!.addResource('sales');
    const salesProductResource = salesResource.addResource('{productId}');
    const forecastsResource = api.root.getResource('api')!.addResource('forecasts');
    const forecastProductResource = forecastsResource.addResource('{productId}');
    const recommendationsResource = api.root.getResource('api')!.addResource('recommendations');

    // Integrations
    const productIntegration = new apigateway.LambdaIntegration(productFunction);
    const salesIntegration = new apigateway.LambdaIntegration(salesFunction);
    const forecastIntegration = new apigateway.LambdaIntegration(forecastFunction);

    productsResource.addMethod('GET', productIntegration);
    productsResource.addMethod('POST', productIntegration);
    productResource.addMethod('GET', productIntegration);
    productResource.addMethod('PUT', productIntegration);
    productResource.addMethod('DELETE', productIntegration);

    salesResource.addMethod('POST', salesIntegration);
    salesProductResource.addMethod('GET', salesIntegration);

    forecastProductResource.addMethod('POST', forecastIntegration);
    forecastProductResource.addMethod('GET', forecastIntegration);
    recommendationsResource.addMethod('GET', forecastIntegration);

    // Output API URL
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'API Gateway URL',
    });
  }
}
