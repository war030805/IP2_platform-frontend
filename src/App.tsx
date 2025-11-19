import {ThemeProvider} from "@/components/theme-provider.tsx";
import { Topbar } from "./components/topbar/Topbar";
import { AppSideBar } from "./components/sidebar/AppSideBar";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {useEffect} from "react";
import {checkIfUserIsLoggedIn} from "@/auth/authUtils.ts";
import keycloak from "@/auth/keycloak.ts";
import {useUserById} from "@/hooks/useUser.ts";
import {useUser} from "@/context/UserContext.tsx";



function App() {
    const {user} = checkIfUserIsLoggedIn() ? useUserById(keycloak.tokenParsed?.sub ?? "") : {user: undefined}
    const {setUser} = useUser();

    useEffect(() => {
       if(!checkIfUserIsLoggedIn()) keycloak.login()
    }, [checkIfUserIsLoggedIn()]);

    if(user != undefined){
        setUser(user)
    }

  return (
          <BrowserRouter>
              <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
                  <div className="flex flex-col">
                      <Topbar/>
                      <SidebarProvider>
                          <AppSideBar/>
                          <main className="p-9">
                              <Routes>
                                  <Route path="/store" element={<h1>Store</h1>}></Route>
                                  <Route path="/library" element={<h1>Library</h1>}></Route>
                                  <Route path="/profile" element={<h1>Profile</h1>}></Route>
                                  <Route path="/friends" element={<h1>Friends</h1>}></Route>
                                  <Route path="/chat" element={<h1>Chat</h1>}></Route>
                                  <Route path="/customization-shop" element={<h1>Customization Shop</h1>}></Route>
                                  <Route path="/" element={<Navigate to={"/store"}/>}/>
                              </Routes>
                          </main>
                      </SidebarProvider>

                  </div>


              </ThemeProvider>
          </BrowserRouter>

  )
}

export default App
