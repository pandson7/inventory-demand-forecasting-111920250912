#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { InventoryDemandForecastingStack111920250912 } from '../lib/backend-stack';

const app = new cdk.App();
new InventoryDemandForecastingStack111920250912(app, 'InventoryDemandForecastingStack111920250912', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
