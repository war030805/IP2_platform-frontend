import {ThemeProvider} from "@/components/theme-provider.tsx";
import { Topbar } from "./components/topbar/Topbar";
import { AppSideBar } from "./components/sidebar/AppSideBar";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {Store} from "@/pages/Store.tsx";
import {checkIfUserIsLoggedIn} from "@/auth/authUtils.ts";
import keycloak from "@/auth/keycloak.ts";
import {useAddUser, useUser} from "@/hooks/user/useUser.ts";
import {useEffect} from "react";
import { ProfilePage } from "./pages/user/ProfilePage";
import {ProfileUpdateFormPage} from "@/pages/user/ProfileUpdateFormPage.tsx";
import {Toaster} from "@/components/ui/sonner.tsx";
import {LibraryPage} from "@/pages/library/LibraryPage.tsx";
import {GameDetailPage} from "@/pages/library/GameDetailPage.tsx";
import type {User} from "@/model/user.ts";
import {usePostUserAnalytic} from "@/hooks/analytics/useAnalytics.ts";
import createUserActivity from "@/model/userActivityDto.ts";
import {LobbyPage} from "@/pages/lobby/LobbyPage.tsx";



function App() {
    const {isLoading,user} = useUser(keycloak.tokenParsed?.sub ?? "")
    const {addUser} = useAddUser()
    const {postUserAnalytic} = usePostUserAnalytic()
    const isLoggedIn = checkIfUserIsLoggedIn()

    useEffect(() => {
        if (!isLoggedIn) {
            keycloak.login().then();
        } else{
            if (keycloak.tokenParsed?.sub) {
                postUserAnalytic(createUserActivity(keycloak.tokenParsed.sub));
            }
        }
    }, [isLoggedIn, postUserAnalytic]);

    useEffect(() => {
        if (!isLoading && isLoggedIn && !user) {

            const token = keycloak.tokenParsed;
            if (!token || !token.sub) return;
            const newUser: User = {
                id: { id: token.sub },
                username: token.preferred_username ?? "",
                displayName: "",
                email: token.email ?? "",
                bio: "Hello I am a new user!"
            }

            addUser(newUser)
        }
    }, [addUser, isLoading, isLoggedIn, user])


    return (
          <BrowserRouter>
              <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
                  <div className="flex flex-col">
                      <Topbar/>
                      <SidebarProvider>
                          <AppSideBar/>
                          <main className="p-9 w-[100%]">
                              <Routes>
                                  <Route path="/store" element={<Store />}></Route>
                                  <Route path="/library" element={<LibraryPage/>}></Route>
                                  <Route path="/profile" element={<ProfilePage/>}></Route>
                                  <Route path="/profile-edit" element={<ProfileUpdateFormPage/>}/>
                                  <Route path="/friends" element={<h1>Friends</h1>}></Route>
                                  <Route path="/chat" element={<h1>Chat</h1>}></Route>
                                  <Route path="/customization-shop" element={<h1>Customization Shop</h1>}></Route>
                                  <Route path="/game-detail" element={<GameDetailPage/>} />
                                  <Route path="/lobby/:lobbyId" element={<LobbyPage/>} />
                                  <Route path="/" element={<Navigate to={"/store"}/>}/>
                              </Routes>
                          </main>
                      </SidebarProvider>
                      <Toaster/>
                  </div>


              </ThemeProvider>
          </BrowserRouter>

  )
}

export default App
