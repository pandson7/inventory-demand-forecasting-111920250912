const API_BASE_URL = 'https://wngaro4fw3.execute-api.us-east-1.amazonaws.com/prod/api';

export interface Product {
  productId: string;
  name: string;
  category: string;
  currentStock: number;
  reorderPoint: number;
  unitCost: number;
  supplier: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Sale {
  productId: string;
  saleDate: string;
  quantitySold: number;
  revenue: number;
  createdAt?: string;
}

export interface Forecast {
  productId: string;
  forecastDate: string;
  predictedDemand: number;
  confidenceInterval: {
    lower: number;
    upper: number;
  };
  generatedAt: string;
  forecastMethod: string;
}

export interface Recommendation {
  productId: string;
  name: string;
  currentStock: number;
  reorderPoint: number;
  recommendedQuantity: number;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Product operations
  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>('/products');
  }

  async getProduct(productId: string): Promise<Product> {
    return this.request<Product>(`/products/${productId}`);
  }

  async createProduct(product: Omit<Product, 'createdAt' | 'updatedAt'>): Promise<Product> {
    return this.request<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  }

  async updateProduct(product: Product): Promise<Product> {
    return this.request<Product>(`/products/${product.productId}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  }

  async deleteProduct(productId: string): Promise<void> {
    await this.request<void>(`/products/${productId}`, {
      method: 'DELETE',
    });
  }

  // Sales operations
  async getSalesHistory(productId: string): Promise<Sale[]> {
    return this.request<Sale[]>(`/sales/${productId}`);
  }

  async recordSale(sale: Omit<Sale, 'createdAt'>): Promise<Sale> {
    return this.request<Sale>('/sales', {
      method: 'POST',
      body: JSON.stringify(sale),
    });
  }

  // Forecasting operations
  async generateForecast(productId: string): Promise<Forecast> {
    return this.request<Forecast>(`/forecasts/${productId}`, {
      method: 'POST',
    });
  }

  async getForecasts(productId: string): Promise<Forecast[]> {
    return this.request<Forecast[]>(`/forecasts/${productId}`);
  }

  async getRecommendations(): Promise<Recommendation[]> {
    return this.request<Recommendation[]>('/recommendations');
  }
}

export const apiService = new ApiService();
