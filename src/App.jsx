import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import MovieSearch from "./pages/MovieSearch";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/movies" element={<MovieSearch />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
