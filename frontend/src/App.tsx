import {BrowserRouter, Route, Routes} from "react-router-dom";
import {TermsPage} from "./pages/TermsPage.tsx";
import {ApplicationPage} from "./pages/ApplicationPage.tsx";
import {MainPage} from "./pages/MainPage.tsx";
import {MainLayout} from "./components/layout/MainLayout.tsx";


export default function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route element={<MainLayout/>}>
            <Route path="/" element={<MainPage/>} />
            <Route path="termspage" element={<TermsPage/>} />
            <Route path="application" element={<ApplicationPage/>} />
            <Route path="*" element={<div className="p-8 text-center text-red-500">400 - Sivu ei löydy</div>}/>
          </Route>
        </Routes>
    </BrowserRouter>
  )
}

