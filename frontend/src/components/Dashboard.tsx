import React, { useState, useEffect } from 'react';
import { apiService, Product, Recommendation } from '../services/api';

const Dashboard: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [productsData, recommendationsData] = await Promise.all([
        apiService.getProducts(),
        apiService.getRecommendations()
      ]);
      setProducts(productsData);
      setRecommendations(recommendationsData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const totalInventoryValue = products.reduce((sum, product) => 
    sum + (product.currentStock * product.unitCost), 0
  );

  const lowStockProducts = products.filter(product => 
    product.currentStock <= product.reorderPoint
  );

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="dashboard">
      <h2>Inventory Dashboard</h2>
      
      <div className="metrics-grid">
        <div className="metric-card">
          <h3>Total Products</h3>
          <div className="metric-value">{products.length}</div>
        </div>
        
        <div className="metric-card">
          <h3>Total Inventory Value</h3>
          <div className="metric-value">${totalInventoryValue.toLocaleString()}</div>
        </div>
        
        <div className="metric-card">
          <h3>Low Stock Alerts</h3>
          <div className="metric-value alert">{lowStockProducts.length}</div>
        </div>
        
        <div className="metric-card">
          <h3>Reorder Recommendations</h3>
          <div className="metric-value">{recommendations.length}</div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section">
          <h3>Low Stock Products</h3>
          {lowStockProducts.length === 0 ? (
            <p>No products with low stock</p>
          ) : (
            <div className="product-list">
              {lowStockProducts.map(product => (
                <div key={product.productId} className="product-item low-stock">
                  <span className="product-name">{product.name}</span>
                  <span className="stock-info">
                    Stock: {product.currentStock} / Reorder: {product.reorderPoint}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="section">
          <h3>Reorder Recommendations</h3>
          {recommendations.length === 0 ? (
            <p>No reorder recommendations</p>
          ) : (
            <div className="recommendations-list">
              {recommendations.map(rec => (
                <div key={rec.productId} className={`recommendation-item priority-${rec.priority.toLowerCase()}`}>
                  <div className="rec-header">
                    <span className="product-name">{rec.name}</span>
                    <span className={`priority priority-${rec.priority.toLowerCase()}`}>
                      {rec.priority}
                    </span>
                  </div>
                  <div className="rec-details">
                    <span>Current: {rec.currentStock}</span>
                    <span>Recommended: {rec.recommendedQuantity}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
