import { Routes, Route, Navigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import Register from "../pages/Register";
import Categories from "../pages/Categories";
import Dashboard from "../pages/Dashboard";
import Movies from "../pages/Movies";

const AppRoutes = () => {
  const { user, categories } = useStore();

  const isRegistered = user.name && user.email;
  const categoriesSelected = categories.length >= 3;

  return (
    <Routes>
      <Route path="/" element={isRegistered ? <Navigate to="/categories" /> : <Register />} />
      <Route 
        path="/categories" 
        element={isRegistered ? <Categories /> : <Navigate to="/" />} 
      />
      <Route 
        path="/dashboard" 
        element={isRegistered && categoriesSelected ? <Dashboard /> : <Navigate to="/categories" />} 
      />
      <Route 
        path="/movies" 
        element={isRegistered && categoriesSelected ? <Movies /> : <Navigate to="/dashboard" />} 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
