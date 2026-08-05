import { BrowserRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import Header from "./components/Header";
import Router from "./routes/Router";
import ModalRoot from "./components/modal/ModalRoot";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Header />
          <Router />
          <ModalRoot />
        </BrowserRouter>
        <ToastContainer position="top-center" />
         <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </>
  );
}

export default App;
