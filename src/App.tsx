import {ThemeProvider} from "@/components/theme-provider.tsx";
import { Topbar } from "./components/topbar/Topbar";
import { AppSideBar } from "./components/sidebar/AppSideBar";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {Store} from "@/pages/Store.tsx";

function App() {

  return (
      <BrowserRouter>
          <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
              <div className="flex flex-col">
                  <Topbar/>
                  <SidebarProvider>
                          <AppSideBar />
                          <main className="flex-1 p-9">
                              <Routes>
                                  <Route path="/store" element={<Store />} />
                                  <Route path="/library" element={<h1>Library</h1>} />
                                  <Route path="/profile" element={<h1>Profile</h1>} />
                                  <Route path="/friends" element={<h1>Friends</h1>} />
                                  <Route path="/chat" element={<h1>Chat</h1>} />
                                  <Route path="/customization-shop" element={<h1>Customization Shop</h1>} />
                                  <Route path="/" element={<Navigate to={"/store"} />} />
                              </Routes>
                          </main>
                  </SidebarProvider>

              </div>


          </ThemeProvider>
      </BrowserRouter>



  )
}

export default App
