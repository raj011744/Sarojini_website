import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Commissions } from "./pages/Commissions";
import { Enquire } from "./pages/Enquire";
import { Home } from "./pages/Home";
import { WorkDetail } from "./pages/WorkDetail";
import { Works } from "./pages/Works";
import { Workshops } from "./pages/Workshops";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/works/:slug" element={<WorkDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/commissions" element={<Commissions />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/enquire" element={<Enquire />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
