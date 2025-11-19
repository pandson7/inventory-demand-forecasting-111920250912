# Inventory Demand Forecasting MVP

A comprehensive cloud-native solution for inventory demand forecasting using AWS services, machine learning, and modern web technologies.

## 🏗️ Architecture Overview

This project implements a scalable inventory demand forecasting system with the following key components:

- **Frontend**: React-based dashboard with real-time analytics and forecasting visualization
- **Backend**: AWS CDK infrastructure with serverless Lambda functions
- **Machine Learning**: AWS Forecast service for demand prediction
- **Data Storage**: DynamoDB for real-time data, S3 for data lake storage
- **Analytics**: Real-time dashboards and reporting capabilities

## 📁 Project Structure

```
inventory-demand-forecasting-111920250912/
├── frontend/                    # React frontend application
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── services/          # API services
│   │   └── App.tsx            # Main application
│   ├── public/                # Static assets
│   └── package.json           # Frontend dependencies
├── backend/                    # AWS CDK infrastructure
│   ├── lib/
│   │   └── backend-stack.ts   # CDK stack definition
│   ├── bin/
│   │   └── backend.ts         # CDK app entry point
│   ├── test/                  # Unit tests
│   └── cdk.out/               # CDK synthesis output
├── specs/                     # Project specifications
│   ├── requirements.md        # Functional requirements
│   ├── design.md             # System design document
│   └── tasks.md              # Implementation tasks
├── generated-diagrams/        # Architecture diagrams
├── pricing/                   # AWS cost analysis
├── qr-code/                  # Project QR code
└── README.md                 # This file
```

## 🚀 Features

### Core Functionality
- **Demand Forecasting**: ML-powered inventory demand predictions
- **Real-time Analytics**: Live dashboards with key metrics
- **Data Integration**: Support for multiple data sources
- **Scalable Architecture**: Cloud-native design for high availability
- **Cost Optimization**: Efficient resource utilization

### Technical Features
- **Serverless Architecture**: AWS Lambda for compute
- **NoSQL Database**: DynamoDB for fast data access
- **Data Lake**: S3 for historical data storage
- **Machine Learning**: AWS Forecast for predictions
- **Modern Frontend**: React with TypeScript
- **Infrastructure as Code**: AWS CDK for deployment

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Redux Toolkit** for state management
- **React Router** for navigation

### Backend & Infrastructure
- **AWS CDK** (Cloud Development Kit)
- **AWS Lambda** (Serverless functions)
- **Amazon DynamoDB** (NoSQL database)
- **Amazon S3** (Object storage)
- **AWS Forecast** (Machine learning service)
- **Amazon API Gateway** (REST API)
- **AWS CloudWatch** (Monitoring)

### Development Tools
- **TypeScript** for type safety
- **Jest** for testing
- **ESLint** for code quality
- **Node.js** runtime environment

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or later)
- **AWS CLI** configured with appropriate credentials
- **AWS CDK** installed globally (`npm install -g aws-cdk`)
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd inventory-demand-forecasting-111920250912
```

### 2. Deploy Backend Infrastructure
```bash
cd backend
npm install
npm run build
cdk bootstrap  # First time only
cdk deploy
```

### 3. Start Frontend Development Server
```bash
cd ../frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`

## 📊 Architecture Diagrams

The project includes comprehensive architecture diagrams:

- **Main Architecture**: Overall system design and component relationships
- **Data Flow**: How data moves through the system
- **Security Architecture**: Security controls and access patterns
- **CDK Deployment**: Infrastructure deployment workflow
- **ML Workflow**: Forecasting algorithm process

View diagrams in the `generated-diagrams/` directory.

## 💰 Cost Analysis

Detailed AWS cost analysis is available in the `pricing/` directory, including:

- Monthly cost estimates for different usage scenarios
- Cost optimization recommendations
- Resource utilization projections

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📈 Monitoring & Observability

The system includes comprehensive monitoring:

- **CloudWatch Metrics**: System performance and health
- **Application Logs**: Detailed logging for troubleshooting
- **Cost Monitoring**: AWS cost tracking and alerts
- **Performance Dashboards**: Real-time system metrics

## 🔒 Security

Security features implemented:

- **IAM Roles**: Least privilege access control
- **VPC**: Network isolation
- **Encryption**: Data encryption at rest and in transit
- **API Security**: Authentication and authorization
- **Compliance**: Industry standard security practices

## 🚀 Deployment

### Production Deployment
1. Configure production AWS environment
2. Update CDK context for production settings
3. Deploy infrastructure: `cdk deploy --profile production`
4. Build and deploy frontend to S3/CloudFront

### Environment Configuration
- **Development**: Local development with AWS services
- **Staging**: Pre-production testing environment
- **Production**: Live production environment

## 📚 Documentation

Additional documentation available:

- [Requirements Document](specs/requirements.md) - Detailed functional requirements
- [System Design](specs/design.md) - Technical architecture details
- [Implementation Tasks](specs/tasks.md) - Development roadmap
- [API Documentation] - REST API specifications (generated)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the documentation in the `specs/` directory
- Review the architecture diagrams for system understanding

## 🔄 Version History

- **v1.0.0** - Initial MVP release with core forecasting functionality
- **v0.9.0** - Beta release with frontend and backend integration
- **v0.8.0** - Alpha release with basic infrastructure

---

**Built with ❤️ using AWS Cloud Services and Modern Web Technologies**
