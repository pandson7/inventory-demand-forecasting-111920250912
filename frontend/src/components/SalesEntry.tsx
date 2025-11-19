import React, { useState, useEffect } from 'react';
import { apiService, Product, Sale } from '../services/api';

const SalesEntry: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [salesHistory, setSalesHistory] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    saleDate: new Date().toISOString().split('T')[0],
    quantitySold: 1,
    revenue: 0
  });

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      loadSalesHistory(selectedProduct);
      const product = products.find(p => p.productId === selectedProduct);
      if (product) {
        setFormData(prev => ({
          ...prev,
          revenue: prev.quantitySold * product.unitCost
        }));
      }
    }
  }, [selectedProduct, formData.quantitySold, products]);

  const loadProducts = async () => {
    try {
      const data = await apiService.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
    }
  };

  const loadSalesHistory = async (productId: string) => {
    try {
      const data = await apiService.getSalesHistory(productId);
      setSalesHistory(data);
    } catch (err) {
      console.error('Failed to load sales history:', err);
      setSalesHistory([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) {
      setError('Please select a product');
      return;
    }

    try {
      setLoading(true);
      await apiService.recordSale({
        productId: selectedProduct,
        saleDate: formData.saleDate,
        quantitySold: formData.quantitySold,
        revenue: formData.revenue
      });
      
      // Reload data
      await loadProducts();
      await loadSalesHistory(selectedProduct);
      
      // Reset form
      setFormData({
        saleDate: new Date().toISOString().split('T')[0],
        quantitySold: 1,
        revenue: 0
      });
      
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to record sale');
    } finally {
      setLoading(false);
    }
  };

  const selectedProductData = products.find(p => p.productId === selectedProduct);

  return (
    <div className="sales-entry-page">
      <h2>Sales Entry</h2>

      {error && <div className="error">{error}</div>}

      <div className="sales-content">
        <div className="sales-form-section">
          <h3>Record New Sale</h3>
          <form onSubmit={handleSubmit} className="sales-form">
            <div className="form-group">
              <label>Product:</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                required
              >
                <option value="">Select a product</option>
                {products.map(product => (
                  <option key={product.productId} value={product.productId}>
                    {product.name} (Stock: {product.currentStock})
                  </option>
                ))}
              </select>
            </div>

            {selectedProductData && (
              <div className="product-info">
                <p><strong>Category:</strong> {selectedProductData.category}</p>
                <p><strong>Current Stock:</strong> {selectedProductData.currentStock}</p>
                <p><strong>Unit Cost:</strong> ${selectedProductData.unitCost.toFixed(2)}</p>
              </div>
            )}

            <div className="form-group">
              <label>Sale Date:</label>
              <input
                type="date"
                value={formData.saleDate}
                onChange={(e) => setFormData({...formData, saleDate: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Quantity Sold:</label>
              <input
                type="number"
                min="1"
                max={selectedProductData?.currentStock || 999}
                value={formData.quantitySold}
                onChange={(e) => setFormData({...formData, quantitySold: parseInt(e.target.value)})}
                required
              />
            </div>

            <div className="form-group">
              <label>Revenue:</label>
              <input
                type="number"
                step="0.01"
                value={formData.revenue}
                onChange={(e) => setFormData({...formData, revenue: parseFloat(e.target.value)})}
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading || !selectedProduct}
            >
              {loading ? 'Recording...' : 'Record Sale'}
            </button>
          </form>
        </div>

        <div className="sales-history-section">
          <h3>Sales History</h3>
          {selectedProduct ? (
            salesHistory.length > 0 ? (
              <div className="sales-history">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Quantity</th>
                      <th>Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesHistory.map((sale, index) => (
                      <tr key={index}>
                        <td>{sale.saleDate}</td>
                        <td>{sale.quantitySold}</td>
                        <td>${sale.revenue.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No sales history for this product</p>
            )
          ) : (
            <p>Select a product to view sales history</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SalesEntry;
