import {StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {UserProvider} from "@/context/UserContext.tsx";
import {QueryClientProvider, QueryClient} from "@tanstack/react-query";
import axios from "axios";


axios.defaults.baseURL = "http://localhost:8080/api";

const queryClient = new QueryClient();

declare global {
    interface Window {
        __TANSTACK_QUERY_CLIENT__:
            import("@tanstack/query-core").QueryClient;
    }
}

window.__TANSTACK_QUERY_CLIENT__ = queryClient;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <QueryClientProvider client={queryClient}>
          <UserProvider>
              <App />
          </UserProvider>
      </QueryClientProvider>
  </StrictMode>,
)
