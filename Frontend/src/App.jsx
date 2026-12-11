import { PortfolioProvider } from "./context/PortfolioContext";
import Home from "./pages/Home";

function App() {
  return (
    <PortfolioProvider>
      <Home />
    </PortfolioProvider>
  );
}

export default App;