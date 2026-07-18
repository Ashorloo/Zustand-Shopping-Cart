import { BrowserRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import Header from "./components/Header";
import Router from "./routes/Router";
import ModalRoot from "./components/modal/ModalRoot";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Router />
        <ModalRoot />
      </BrowserRouter>
      <ToastContainer position="top-center" />
    </>
  );
}

export default App;
