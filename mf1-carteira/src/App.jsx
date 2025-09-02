// src/App.jsx
import WalletDashboard from './components/WalletDashboard';

function App() {
  return <WalletDashboard stablecoinBalance={150.25} exchangeRate={5.12} />;
}

export default App;