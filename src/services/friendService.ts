import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {FriendRequest, FriendRequestId, Friendship, FriendshipId} from "@/model/friend.ts";

export async function getFriendshipsFromUser(){
    const {data: friendships} = await axios.get<Friendship[]>(`/api/friendship`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return friendships;
}

export async function stopFriendship(friendshipId: FriendshipId) {
    await axios.delete(`/api/friendship/stopFriendship/${friendshipId.id}`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`,
        },
    });
}

export async function getFriendRequestsForUser(){
    const {data: friendRequests} = await axios.get<FriendRequest[]>(`/api/friendship/receivedRequests`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return friendRequests;
}

export async function addFriendRequest(friendsUserId: string){
    const { data: friendRequest } = await axios.post<FriendRequest>(
        `/api/friendship/sendFriendRequest/${friendsUserId}`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return friendRequest;
}

export async function deleteFriendRequest(friendRequestId: FriendRequestId) {
    return await axios.delete(`/api/friendship/deleteRequest/${friendRequestId}`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    });
}

export async function acceptFriendRequest(friendRequestId: FriendRequestId) {
    const { data: friendship } = await axios.post(
        `/api/friendship/acceptRequest/${friendRequestId}`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return friendship;
}

export async function getFriendshipById(id: string){
    const {data: isFriend} = await axios.get(`/api/friendship/isFriend/${id}`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return isFriend;
}