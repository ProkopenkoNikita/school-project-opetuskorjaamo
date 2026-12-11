import {BrowserRouter, Route, Routes} from "react-router-dom";
import {TermsPage} from "./pages/TermsPage.tsx";
import {ApplicationPage} from "./pages/ApplicationPage.tsx";
import {ApplicationSuccessPage} from "./pages/ApplicationSuccessPage.tsx";
import {MainPage} from "./pages/MainPage.tsx";
import {MainLayout} from "./components/layout/MainLayout.tsx";
import {ApplicationLayout} from "./components/layout/ApplicationLayout.tsx";


export default function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route element={<MainLayout/>} >
            <Route path="/" element={<MainPage/>} />
            <Route element={<ApplicationLayout/>} >
              <Route path="termspage" element={<TermsPage/>} />
              <Route path="application" element={<ApplicationPage/>} />
              <Route path="/applicationsuccess" element={<ApplicationSuccessPage/>}/>
            </Route>
            <Route path="*" element={<div className="p-8 text-center text-red-500">400 - Sivu ei löydy</div>}/>
          </Route>
        </Routes>
    </BrowserRouter>
  )
}

