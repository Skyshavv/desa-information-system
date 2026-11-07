import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/appRoutes.jsx";

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App; 