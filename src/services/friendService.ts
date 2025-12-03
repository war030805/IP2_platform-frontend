import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {FriendRequest, Friendship} from "@/model/friend.ts";

export async function getFriendshipsFromUser(){
    const {data: friendships} = await axios.get<Friendship[]>(`/api/friendship`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return friendships;
}

export async function getFriendRequestsForUser(){
    const {data: friendRequests} = await axios.get<FriendRequest[]>(`/api/friendship/receivedRequests`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return friendRequests;
}