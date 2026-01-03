import {ThemeProvider} from "@/components/theme-provider.tsx";
import {Topbar} from "./components/topbar/Topbar";
import {AppSideBar} from "./components/sidebar/AppSideBar";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {useAddUser, useUser} from "@/hooks/user/useUser.ts";
import {useEffect} from "react";
import {ProfilePage} from "./pages/user/ProfilePage";
import {ProfileUpdateFormPage} from "@/pages/user/ProfileUpdateFormPage.tsx";
import {Toaster} from "@/components/ui/sonner.tsx";
import {LibraryPage} from "@/pages/library/LibraryPage.tsx";
import {GameDetailPage} from "@/pages/library/GameDetailPage.tsx";
import type {User} from "@/model/user.ts";
import {usePostUserAnalytic} from "@/hooks/analytics/useAnalytics.ts";
import {FriendsPage} from "@/pages/friends/FriendsPage.tsx";
import {useUserStatusPing} from "@/hooks/user/useUserStatusPing.ts";
import {StorePage} from "@/pages/store/StorePage.tsx";
import {AuthProvider} from "@/context/AuthProvider.tsx";
import {LobbyPage} from "@/pages/lobby/LobbyPage.tsx";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import createUserActivity from "@/model/userActivity.ts";
import {LobbyAcceptLobbyInviteRedirectPage} from "@/pages/lobby/LobbyAcceptLobbyInviteRedirectPage.tsx";
import {LobbyInvites} from "@/components/invites/LobbyInvites.tsx";
import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import "@/styles/chat-chatscope.scss"
import CustomizationShop from "@/pages/cosmetic/CustomzationShopPage.tsx";
import {CosmeticsProvider} from "@/context/cosmetics/CosmeticsProvider.tsx";
import {useCosmeticsContext} from "@/hooks/cosmetic/useCosmeticsContext.ts";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {FriendChatPage} from "@/pages/chat/FriendChatPage.tsx";
import {StoreGameDetailPage} from "@/pages/store/StoreGameDetailPage.tsx";
import {UnauthenticatedPage} from "@/pages/user/UnauthenticatedPage.tsx";
import NotificationPage from "@/pages/notifications/NotificationPage.tsx";
import {StatisticsPage} from "@/pages/statistics/StatisticsPage.tsx";

const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                refetchInterval: 120000,
                refetchOnWindowFocus: true,
                refetchOnReconnect: true,
                staleTime: 0,
            },
        },
    }
)


function AppContent() {
    const {userId, userEmail, username, isAuthenticated} = useAuth();
    const {isLoading, user} = useUser(userId ?? "");
    const {addUser} = useAddUser();
    const {postUserAnalytic} = usePostUserAnalytic();

    useEffect(() => {
        if (isAuthenticated && userId) {
            postUserAnalytic(createUserActivity(userId));
        }
    }, [isAuthenticated, userId, postUserAnalytic]);


    useEffect(() => {
        if (!isLoading && isAuthenticated && userId && !user) {
            const newUser: User = {
                lastSeen: new Date().toISOString(), level: 1,totalPoints: 0, status: "OFFLINE",
                id: {id: userId},
                username: username ?? "",
                displayName: "",
                email: userEmail ?? "",
                bio: "Hello I am a new user!",
                notificationPreference: "NONE",
            };

            addUser(newUser);
        }
    }, [addUser, isLoading, isAuthenticated, userId, user, username, userEmail]);

    useUserStatusPing();

    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <div className="flex flex-col">
                <Topbar/>
                <SidebarProvider>
                    <AppSideBar/>
                    <main className="p-9 w-[100%]">
                        <LobbyInvites/>
                        <Routes>
                            <Route path="/store" element={<StorePage/>}></Route>
                            <Route path="/store/:gameId" element={<StoreGameDetailPage/>}></Route>
                            <Route path="/library" element={<LibraryPage/>}></Route>
                            <Route path="/profile/:id" element={<ProfilePage />} />
                            <Route path="/profile-edit" element={<ProfileUpdateFormPage/>}/>
                            <Route path="/friends" element={<FriendsPage/>}></Route>
                            <Route path="/chat" element={<FriendChatPage/>}></Route>
                            <Route path="/customization-shop" element={<CustomizationShop/>}></Route>
                            <Route path="/notifications" element={<NotificationPage/>}></Route>
                            <Route path="/game-detail" element={<GameDetailPage/>}/>
                            <Route path="/lobby/:lobbyId" element={<LobbyPage/>} />
                            <Route path="/lobby/invite/:lobbyId" element={<LobbyAcceptLobbyInviteRedirectPage/>} />
                            <Route path="/unauthenticated" element={<UnauthenticatedPage/>}/>
                            <Route path="/statistics" element={<StatisticsPage/>}/>
                            <Route path="/" element={<Navigate to={"/store"}/>}/>
                        </Routes>
                    </main>
                </SidebarProvider>
                <Toaster/>
            </div>
        </ThemeProvider>
    )
}

function AppContentWrapper() {
    const cosmeticsContext = useCosmeticsContext();

    if (!cosmeticsContext) return <AppContent />;

    const equipped = cosmeticsContext.equipped;
    const backgroundColor = equipped?.background?.primaryColor || "#f4f6fb";
    const secondaryColor = equipped?.background?.secondaryColor;

    const backgroundStyle: React.CSSProperties = secondaryColor
        ? { background: `linear-gradient(135deg, ${backgroundColor}, ${secondaryColor})` }
        : { "--background": backgroundColor } as React.CSSProperties;

    return (
        <div style={backgroundStyle} className="min-h-screen">
            <AppContent />
        </div>
    );
}


function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <AuthProvider>
                    <CosmeticsProvider>
                        <AppContentWrapper/>
                    </CosmeticsProvider>
                </AuthProvider>
            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App
