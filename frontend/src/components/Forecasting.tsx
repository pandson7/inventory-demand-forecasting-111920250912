import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { apiService, Product, Forecast, Sale } from '../services/api';

const Forecasting: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [salesHistory, setSalesHistory] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      loadForecastData(selectedProduct);
    }
  }, [selectedProduct]);

  const loadProducts = async () => {
    try {
      const data = await apiService.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
    }
  };

  const loadForecastData = async (productId: string) => {
    try {
      const [forecastsData, salesData] = await Promise.all([
        apiService.getForecasts(productId),
        apiService.getSalesHistory(productId)
      ]);
      setForecasts(forecastsData);
      setSalesHistory(salesData);
    } catch (err) {
      console.error('Failed to load forecast data:', err);
      setForecasts([]);
      setSalesHistory([]);
    }
  };

  const generateForecast = async () => {
    if (!selectedProduct) return;

    try {
      setLoading(true);
      setError(null);
      await apiService.generateForecast(selectedProduct);
      await loadForecastData(selectedProduct);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate forecast');
    } finally {
      setLoading(false);
    }
  };

  const prepareChartData = () => {
    const salesData = salesHistory.map(sale => ({
      date: sale.saleDate,
      actual: sale.quantitySold,
      type: 'actual'
    }));

    const forecastData = forecasts.map(forecast => ({
      date: forecast.forecastDate,
      predicted: forecast.predictedDemand,
      lower: forecast.confidenceInterval.lower,
      upper: forecast.confidenceInterval.upper,
      type: 'forecast'
    }));

    // Combine and sort by date
    const combined = [...salesData, ...forecastData].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return combined;
  };

  const selectedProductData = products.find(p => p.productId === selectedProduct);
  const chartData = prepareChartData();
  const latestForecast = forecasts.length > 0 ? forecasts[0] : null;

  return (
    <div className="forecasting-page">
      <h2>Demand Forecasting</h2>

      {error && <div className="error">{error}</div>}

      <div className="forecasting-controls">
        <div className="form-group">
          <label>Select Product:</label>
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
          >
            <option value="">Choose a product</option>
            {products.map(product => (
              <option key={product.productId} value={product.productId}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        {selectedProduct && (
          <button 
            className="btn btn-primary"
            onClick={generateForecast}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Forecast'}
          </button>
        )}
      </div>

      {selectedProductData && (
        <div className="product-summary">
          <h3>Product Information</h3>
          <div className="product-details">
            <div className="detail-item">
              <span className="label">Name:</span>
              <span className="value">{selectedProductData.name}</span>
            </div>
            <div className="detail-item">
              <span className="label">Current Stock:</span>
              <span className="value">{selectedProductData.currentStock}</span>
            </div>
            <div className="detail-item">
              <span className="label">Reorder Point:</span>
              <span className="value">{selectedProductData.reorderPoint}</span>
            </div>
          </div>
        </div>
      )}

      {latestForecast && (
        <div className="forecast-summary">
          <h3>Latest Forecast</h3>
          <div className="forecast-details">
            <div className="forecast-item">
              <span className="label">Predicted Demand:</span>
              <span className="value">{latestForecast.predictedDemand} units</span>
            </div>
            <div className="forecast-item">
              <span className="label">Confidence Range:</span>
              <span className="value">
                {latestForecast.confidenceInterval.lower} - {latestForecast.confidenceInterval.upper} units
              </span>
            </div>
            <div className="forecast-item">
              <span className="label">Generated:</span>
              <span className="value">
                {new Date(latestForecast.generatedAt).toLocaleDateString()}
              </span>
            </div>
            <div className="forecast-item">
              <span className="label">Method:</span>
              <span className="value">{latestForecast.forecastMethod}</span>
            </div>
          </div>
        </div>
      )}

      {chartData.length > 0 && (
        <div className="forecast-chart">
          <h3>Sales History & Forecast</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#2196F3" 
                name="Actual Sales"
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="predicted" 
                stroke="#FF9800" 
                strokeDasharray="5 5"
                name="Predicted Demand"
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="lower" 
                stroke="#FFC107" 
                strokeDasharray="2 2"
                name="Lower Bound"
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="upper" 
                stroke="#FFC107" 
                strokeDasharray="2 2"
                name="Upper Bound"
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {selectedProduct && salesHistory.length === 0 && (
        <div className="no-data">
          <p>No sales history available for this product. Add some sales data first to generate forecasts.</p>
        </div>
      )}
    </div>
  );
};

export default Forecasting;
