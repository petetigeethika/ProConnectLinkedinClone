import DashboardLayout from "@/config/layout/DashboardLayout";
import UserLayout from "@/config/layout/UserLayout"
import { React, use, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyConnectionRequests } from "@/config/Redux/action/authAction";
import { useRouter } from "next/router";
import styles from "./index.module.css";
import { acceptConnectionRequest } from "@/config/Redux/action/authAction";
import { connection } from "next/server";
import { baseURL } from "@/clientServer";

export default function myConnections() {
   const dispatch = useDispatch();
   const router = useRouter();
   const authState = useSelector((state) => state.auth);
   useEffect(() => {
      dispatch(getMyConnectionRequests({ token: localStorage.getItem("token") }));
   }, []);

   useEffect(() => {
      if (authState.connectionRequest.length !== 0) {
         console.log(authState.connectionRequest);
      }
   }, [authState.connectionRequest]);

   return (
      <UserLayout>
         <DashboardLayout>
            <div>
               <h3>Approval Connections</h3>
               {authState.connectionRequest.length === 0 && <h1 style={{paddingLeft:"1rem"}}>No Connection Request Pending</h1>}
               {authState.connectionRequest.length !== 0 &&
                  authState.connectionRequest.filter((connection) => connection.status_accepted === null).map((user, index) => {
                     return (
                        <div onClick={async () => {
                           router.push(`/view_profile/${user.userId.username}`)
                        }} className={StyleSheet.userCard}>
                           <div style={{ display: "flex", alignItems: "center", gap: "1.2rem",paddingLeft:"1rem"}}>
                              <div className={StyleSheet.profilePicture}>
                                 <img height={150} src={`${baseURL}/${user.userId.profilePicture}`} alt="" />
                              </div>
                              <div className={StyleSheet.userInfo}>
                                 <h3>{user.userId.name}</h3>
                                 <p>{user.userId.username}</p>
                              </div>
                              <button onClick={(e) => {
                                 e.stopPropagation();
                                 dispatch(acceptConnectionRequest({
                                    token: localStorage.getItem("token"), requestId: user._id, approval_status: "accept"
                                 }));
                              }}>Accept</button>
                           </div>
                        </div>
                     )
                  })}
               <div>
                  <h3>My Connections</h3>
                  {authState.connectionRequest.length !== 0 &&
                     authState.connectionRequest.filter((connection) => connection.status_accepted !== null).map((user, index) => {
                        return (
                           <div>
                              <div style={{ display: "flex", alignItems: "center", gap: "1.2rem",paddingLeft:"1rem"}}>
                                 <div className={StyleSheet.profilePicture}>
                                    <img height={150} src={`${baseURL}/${user.userId.profilePicture}`} alt="" />
                                 </div>
                                 <div className={StyleSheet.userInfo}>
                                    <h3>{user.userId.name}</h3>
                                    <p>{user.userId.username}</p>
                                 </div>
                              </div>
                           </div>
                        );
                     })}
               </div>
            </div>
         </DashboardLayout>
      </UserLayout>
   );
}