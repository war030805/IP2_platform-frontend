import type {User} from "@/services/userService.ts";

interface ProfileUpdateForm{
    user: User
}

export function ProfileUpdateForm({user} : ProfileUpdateForm){
    return (
        <div className="w-[70%] m-auto">
            <h1 className="text-2xl font-bold">Edit Profile</h1>
            <p className="mt-3 text-gray-600">Update your profile information and settings</p>
        </div>
    )
}