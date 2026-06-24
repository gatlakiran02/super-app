import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
