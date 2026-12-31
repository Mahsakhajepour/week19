import {Route,Routes} from 'react-router-dom'
import RegisterForm from './components/RegisterForm'
import LoginForm from './components/LoginForm'
import ProductsPage from './components/ProductsPage';
function App() {
  return (
    <Routes>
     
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/products" element={<ProductsPage />} />
      </Routes>
    
  );
}

export default App
