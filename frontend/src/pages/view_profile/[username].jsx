import clientServer from "@/clientServer";
import DashboardLayout from "@/config/layout/DashboardLayout";
import UserLayout from "@/config/layout/UserLayout";
import { React, useEffect,useState } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./index.module.css";
import { useDispatch, useSelector } from "react-redux";
import { getAllPosts } from "@/config/Redux/action/PostAction";
import { getConnectionsRequest, getMyConnectionRequests, sendConnectionRequest } from "@/config/Redux/action/authAction";
import { baseURL } from "@/clientServer";

export default function viewProfilePage({userProfile}) {
   const searchParams = useSearchParams();
   console.log(searchParams);
   const [userPosts, setUserPosts] = useState([]);
   const [isCurrentUserInConnection, setIsCurrentUserInConnection] = useState(false);
   const [isConnectionNull, setIsConnectionNull] = useState(true);
   const postReducer = useSelector((state) => state.post);
   const authState = useSelector((state) => state.auth);
   const dispatch = useDispatch();

   const getUsersPost = async () => {
      await dispatch(getAllPosts());
      await dispatch(getConnectionsRequest({ token: localStorage.getItem("token") }));
   }

   useEffect(() => {
      let post = postReducer.posts.filter((post) => {
         return post.userId.username === userProfile.userId.username
      });
      setUserPosts(post);
   }, [postReducer.posts]);

   useEffect(() => {
      console.log(authState.connections, userProfile.userId.name);
      if (authState.connections.some(user => user.connectionId._id === userProfile.userId._id)) {
         setIsCurrentUserInConnection(true);
         if (authState.connections.find(user => user.connectionId._id === userProfile.userId._id).status_accepted === true) {
            setIsConnectionNull(false);
         }
      }
      if (authState.connectionRequest.some(user => user.userId._id === userProfile.userId._id)) {
         setIsCurrentUserInConnection(true);
         if (authState.connectionRequest.find(user => user.userId._id === userProfile.userId._id).status_accepted === true) {
            setIsConnectionNull(false);
         }
      }
   }, [authState.connections,authState.connectionRequest]);

   useEffect(() => {
      getUsersPost();
   },[]);
   return (
      <UserLayout>
         <DashboardLayout>
            <div className={styles.container}>
               <div className={styles.backDropContainer}>
                  <img className={styles.backDrop} src={`${baseURL}/${userProfile.userId.profilePicture}`} />
               </div>
               <div className={styles.profileContainer__details}>
                  <div style={{ display: "flex", gap: "0.7rem" }}>
                     <div>
                        <div style={{ display: "flex", width: "fit-content", alignItems: "center", gap: "1.2rem" }}>
                           <h2>{userProfile.userId.name}</h2>
                           <p style={{color:"grey"}}>{userProfile.userId.username}</p>
                        </div>
                        <div className={styles.newContainer}>
                           {isCurrentUserInConnection ?
                           <button style={{marginBottom:"1rem"}} className={styles.connectedButton}>{isConnectionNull ? "Pending" : "Connected"}</button>
                           : <button style={{marginBottom:"1rem"}} onClick={async() => {
                              await dispatch(sendConnectionRequest({ token: localStorage.getItem("token"), connectionId: userProfile.userId._id }));
                           }} className={styles.connectBtn}>Connect</button>
                           }
                           <svg onClick={async () => {
                              const response = await clientServer.get(`/downloadResume?id=${userProfile.userId._id}`);
                              window.open(`${baseURL}/${response.data.result}`);
                           }} style={{ width:"1.2em" }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15M9 12l3 3m0 0 3-3m-3 3V2.25" />
                           </svg>
                        </div>
                        <div>{userProfile.bio}</div>
                        <div>
                           <h3 style={{paddingTop:"1rem"}}>Recent Activity</h3>
                           {userPosts.map((post) => {
                              return (
                                 <div key={post._id} className={styles.postCard}>
                                    <div className={styles.card}>
                                       <div className={styles.card__profileContainer}>
                                          {post.media !== "" ? <img src={`${baseURL}/${post.media}`} alt="" /> :
                                             <div style={{ width: "3.4rem", heght: "3.4rem" }}></div>}
                                       </div>
                                       <p>{post.body}</p>
                                    </div>
                                 </div>
                              );
                           })}
                        </div>
                     </div>
                  </div>
                  <div className="workHistory">
                     <h4>Work History</h4>
                     <div className={styles.workHistoryContainer}>
                        {userProfile.pastWork.map((work, index) => {
                           return (
                              <div key={index} className={styles.workHistoryCard}>
                                 <p style={{ fontWeight: "bold", display: "flex", alignItems: "center", gap: "0.8rem" }}>
                                    {work.company}-{work.position}
                                 </p>
                                 <p>{work.years}</p>
                              </div>
                           );
                        })}
                     </div>
                  </div>
               </div>
            </div>
         </DashboardLayout>
      </UserLayout>
   );
}
export async function getServerSideProps(context) {
   console.log(context.query.username);
   const request = await clientServer.get("/user/get_userProfile_from_username", {
      params: {
         username: context.query.username
      }
   });
   const response = await request.data;
   console.log(response);
   return { props: { userProfile: response.userProfile } };
}