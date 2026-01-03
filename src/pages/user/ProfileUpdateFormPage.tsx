import {ArrowLeft, Save} from "lucide-react";
import {useNavigate} from "react-router";
import {z} from "zod";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useUpdateProfileVisibility, useUpdateUser, useUser} from "@/hooks/user/useUser.ts";
import {Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage,} from "@/components/ui/form"
import {Input} from "@/components/ui/input"
import {Button} from "@/components/ui/button.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import {ProfilePicture} from "@/components/user/ProfilePicture.tsx";
import {toast} from "sonner";
import {useEffect} from "react";
import type {ProfileVisibility, User, UserStatus} from "@/model/user.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {UserCosmeticsOverview} from "@/components/user/UserCosmeticsOverview.tsx";
import {LoadingOverlay} from "@/components/shared/LoadingOverlay.tsx";
import {Error} from "@/components/shared/Error.tsx";


const formSchema = z.object({
    username: z.string().min(1, "Username is required"),
    displayName: z.string().optional(),
    email: z.string().min(1, "Email is required"),
    bio: z.string().optional(),
    level: z.number(),
    totalPoints: z.number(),
    status: z.enum(["ONLINE", "OFFLINE"] as UserStatus[]),
    lastSeen: z.string(),
    statistics: z.enum(["PRIVATE", "FRIENDS_ONLY", "PUBLIC"] as ProfileVisibility[]),
    achievements: z.enum(["PRIVATE", "FRIENDS_ONLY", "PUBLIC"] as ProfileVisibility[]),
    progress: z.enum(["PRIVATE", "FRIENDS_ONLY", "PUBLIC"] as ProfileVisibility[]),
    notifications: z.enum(["NONE", "EMAIL", "PLATFORM"])
})

export function ProfileUpdateFormPage() {
    const {userId, isAuthenticated, redirectUnauthenticated} = useAuth()
    const {user} = useUser(userId!);
    const navigate = useNavigate()
    const {
        updateProfileVisibility,
        isPending: isPendingUpdatingProfileVisibility,
        isError: isErrorUpdatingProfileVisibility,
        error: errorUpdatingProfileVisibility
    } = useUpdateProfileVisibility(userId!);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: user?.username,
            displayName: user?.displayName,
            email: user?.email,
            bio: user?.bio,
            level: user?.level,
            totalPoints: user?.totalPoints,
            status: user?.status,
            lastSeen: user?.lastSeen,
            statistics: user?.profileVisibilitySettings?.statistics ?? "PRIVATE",
            achievements: user?.profileVisibilitySettings?.achievements ?? "PRIVATE",
            progress: user?.profileVisibilitySettings?.progress ?? "PRIVATE",
            notifications: user?.notificationPreference ?? "EMAIL"
        }
    })

    useEffect(() => {
        if (user) {
            form.reset({
                username: user.username,
                displayName: user.displayName ?? "",
                email: user.email,
                bio: user.bio ?? "",
                level: user.level,
                totalPoints: user.totalPoints,
                status: user.status,
                lastSeen: user.lastSeen,
                statistics: user.profileVisibilitySettings?.statistics ?? "PRIVATE",
                achievements: user.profileVisibilitySettings?.achievements ?? "PRIVATE",
                progress: user.profileVisibilitySettings?.progress ?? "PRIVATE",
            })
        }
    }, [user, form])

    const {updateUser, isPending, isError, error} = useUpdateUser()

    if(!isAuthenticated) redirectUnauthenticated();

    function onSubmit(values: z.infer<typeof formSchema>) {
        if (!userId) {
            return;
        }

        const userToUpdate: User = {
            id: {
                id: userId
            },
            username: values.username ?? user?.username,
            displayName: values.displayName ?? "",
            email: values.email ?? user?.email,
            bio: values.bio ?? "",
            level: values.level,
            status: values.status,
            lastSeen: values.lastSeen,
            totalPoints: values.totalPoints,
            notificationPreference: values.notifications
        }

        updateUser(userToUpdate)

        updateProfileVisibility({
            statistics: values.statistics,
            achievements: values.achievements,
            progress: values.progress
        });

        toast.success("Updated profile!")
        navigate(`/profile/${userId}`)

    }

    if (isPending || isPendingUpdatingProfileVisibility) return <LoadingOverlay title="Updating profile visibility"/>

    if (isError || isErrorUpdatingProfileVisibility) return <Error name={`Error has occured: ${error?.message || errorUpdatingProfileVisibility?.message}`}/>

    return (
        <div className="w-[70%] m-auto">
            <button
                className="cursor-pointer"
                onClick={() => navigate(`/profile/${userId}`)}
            >
                <p className="text-sm pl-2 font-bold flex gap-2 items-center"><ArrowLeft size={16}/> Back to profile</p>
            </button>
            <h1 className="mt-9 text-2xl font-bold">Edit Profile</h1>
            <p className="mt-3 text-gray-600">Update your profile information and settings</p>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className=" mt-8">
                    <div className="space-y-10 mt-6 bg-card rounded-xl border-1 border-gray-700 p-9">
                        <p className="font-bold">Profile Picture</p>
                        <div className="flex items-center gap-6">
                            <ProfilePicture/>
                            <div>
                                <p>Visit the Customization Shop to unlock new avatars and frames</p>
                                <p className="mt-2 text-sm text-gray-600">Current: Default Avatar</p>
                            </div>
                        </div>
                        <div className="mt-6">
                            <p className="font-bold mb-2">Your Cosmetics</p>
                            {userId && <UserCosmeticsOverview userId={userId} />}
                        </div>
                    </div>
                    <div className="space-y-10 mt-6 bg-card rounded-xl border-1 border-gray-700 p-9">
                        <p className="font-bold">Basic Information</p>

                        <FormField
                            disabled={true}
                            control={form.control}
                            name="username"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Username</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="GameMaster_X"
                                            type="text"
                                            {...field} />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />

                        <FormField
                            disabled={true}
                            control={form.control}
                            name="email"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Email Address</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="gamemaste@example.com"
                                            type="email"
                                            {...field} />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="displayName"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Display Name</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="GameMaster_x_67"
                                            type="text"
                                            {...field} />
                                    </FormControl>
                                    <FormDescription>A friendly name that appears alongside your
                                        username</FormDescription>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />



                        <FormField
                            control={form.control}
                            name="bio"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Bio</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Pro gamer ● Achievement Hunter ● Friend to All"
                                            {...field}
                                        />
                                    </FormControl>

                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="space-y-10 mt-6 bg-card rounded-xl border-1 border-gray-700 p-9">
                        <p className="font-bold">Profile Visibility</p>
                        <FormField
                            control={form.control}
                            name="statistics"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Statistics</FormLabel>
                                    <FormControl>
                                        <select
                                            className="w-full rounded-md border border-gray-700 bg-background p-2 text-black"
                                            {...field}
                                        >
                                            <option value="PUBLIC">Public</option>
                                            <option value="FRIENDS_ONLY">Friends only</option>
                                            <option value="PRIVATE">Private</option>
                                        </select>
                                    </FormControl>
                                    <FormDescription>
                                        Who can see your statistics.
                                    </FormDescription>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="achievements"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Achievements</FormLabel>
                                    <FormControl>
                                        <select
                                            className="w-full rounded-md border border-gray-700 bg-background p-2 text-black"
                                            {...field}
                                        >
                                            <option value="PUBLIC">Public</option>
                                            <option value="FRIENDS_ONLY">Friends only</option>
                                            <option value="PRIVATE">Private</option>
                                        </select>
                                    </FormControl>
                                    <FormDescription>
                                        Who can see your achievements.
                                    </FormDescription>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="progress"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Progress</FormLabel>
                                    <FormControl>
                                        <select
                                            className="w-full rounded-md border border-gray-700 bg-background p-2 text-black"
                                            {...field}
                                        >
                                            <option value="PUBLIC">Public</option>
                                            <option value="FRIENDS_ONLY">Friends only</option>
                                            <option value="PRIVATE">Private</option>
                                        </select>
                                    </FormControl>
                                    <FormDescription>
                                        Who can see your profile progress & level.
                                    </FormDescription>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="space-y-10 mt-6 bg-card rounded-xl border-1 border-gray-700 p-9">
                        <p className="font-bold">Notification Preferences</p>

                        <FormField
                            control={form.control}
                            name="notifications"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Notifications</FormLabel>
                                    <FormControl>
                                        <select
                                            className="w-full rounded-md border border-gray-700 bg-background p-2 text-black"
                                            {...field}
                                        >
                                            <option value="NONE">No notifications</option>
                                            <option value="EMAIL">Via email</option>
                                            <option value="PLATFORM">On platform</option>
                                        </select>
                                    </FormControl>
                                    <FormDescription>
                                        Choose how you want to receive notifications about your profile, events, or updates.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="mt-6 flex justify-end gap-4">
                        <Button type="button"
                                className="font-bold text-black bg-white hover:text-black hover:bg-white hover:scale-105 transition duration-300 cursor-pointer"
                                onClick={() => navigate(`/profile/${userId}`)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit"
                                className="font-bold hover:scale-105 transition duration-300 cursor-pointer "><Save/> Save
                            Changes</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}
