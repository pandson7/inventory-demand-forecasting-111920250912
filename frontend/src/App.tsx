import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import ProductList from './components/ProductList';
import SalesEntry from './components/SalesEntry';
import Forecasting from './components/Forecasting';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-brand">
            <h1>Inventory Forecasting System</h1>
          </div>
          <div className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/products">Products</Link>
            <Link to="/sales">Sales Entry</Link>
            <Link to="/forecasting">Forecasting</Link>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/sales" element={<SalesEntry />} />
            <Route path="/forecasting" element={<Forecasting />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
