import { ThemeProvider } from "./context/ThemeContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { PageNotFound } from "./pages/PageNotFound";
import { Ecommerce } from "./pages/Ecommerce";
import { OrderList } from "./pages/OrderList";

function App() {

  return (
    <>
      <ThemeProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ecommerce" element={<Ecommerce />} />
            <Route path="/order-list" element={<OrderList />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </>
  )
}

export default App
