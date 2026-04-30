import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loker from "./pages/Loker";
import Detail from "./pages/Detail";
import Lamar from "./pages/Lamar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/loker" element={<Loker />} />
        <Route path="/loker/:id" element={<Detail />} />
        <Route path="/loker/:id/apply" element={<Lamar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;