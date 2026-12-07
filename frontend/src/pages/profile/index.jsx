import { React, useEffect,useState } from "react";
import UserLayout from "@/config/layout/UserLayout";
import DashboardLayout from "@/config/layout/DashboardLayout";
import { useDispatch, useSelector } from "react-redux";
import { getAboutUser } from "@/config/Redux/action/authAction";
import { getAllPosts } from "@/config/Redux/action/PostAction";
import styles from "./index.module.css";
import clientServer from "@/clientServer";
import { baseURL } from "@/clientServer";

export default function Profile() {
   const dispatch = useDispatch();
   const authState = useSelector((state) => state.auth);
   const postReducer = useSelector((state) => state.post);
   const [userProfile, setUserProfile] = useState(null);
   const [userPosts, setUserPosts] = useState([]);
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [inputData, setInputData] = useState({ company: "", position: "", years: "" });
   useEffect(() => {
      dispatch(getAboutUser({ token: localStorage.getItem("token") }));
      dispatch(getAllPosts());
   }, []);

   useEffect(() => {
      if (authState.user != undefined) {
         setUserProfile(authState.user);
      }
   }, [authState.user]);

   useEffect(() => {
      if (userProfile !== null && postReducer.posts.length !== 0) {
         let post = postReducer.posts.filter((post) => {
            return post.userId.username === userProfile.userId.username
         });
         setUserPosts(post);
      }
   }, [postReducer.posts, userProfile]);
   
   const updateProfilePicture = async (file) => {
      const formData = new FormData();
      formData.append('profile_picture', file);
      formData.append('token', localStorage.getItem("token"));
      const response = await clientServer.post("/update_profile_picture", formData, {
         headers: {
            'Content-Type': 'multipart/form-data',
         }
      });
      dispatch(getAboutUser({ token: localStorage.getItem("token") }));
   }
   const updateProfileData = async () => {
      const response1 = await clientServer.post("/user_update", {
         token: localStorage.getItem("token"),
         name: userProfile.userId.name
         }
      );
      const response2 = await clientServer.post("/update_profile_data", {
         token: localStorage.getItem("token"),
         newProfileData: {
            bio: userProfile.bio,
            currentPost: userProfile.currentPost,
            pastWork: userProfile.pastWork,
            education: userProfile.education
         }
      });
      await dispatch(getAboutUser({ token: localStorage.getItem("token") }));
   }
   const handleAddWork = () => {
      setUserProfile({ ...userProfile, pastWork: [...userProfile.pastWork, inputData] });
      setIsModalOpen(false);
   }
   const handleInputChange = (e) => {
      setInputData({...inputData, [e.target.name]: e.target.value });
   }
   return (
      <UserLayout>
         <DashboardLayout>
            {userProfile !== null && userProfile.userId.username &&
               <div className={styles.container}>
                  <div className={styles.backDropContainer}>
                     <label htmlFor="ProfilePictureUpload" className={styles.backDrop_overlay}>
                        <p style={{ textAlign: "center", color: "white" }}>Edit</p>
                     </label>
                     <input type="file" id="ProfilePictureUpload" onChange={(e)=>updateProfilePicture(e.target.files[0])} />
                     <img className={styles.backDrop} src={`${baseURL}/${userProfile.userId.profilePicture}`} alt=""/>
                  </div>
                  <div className={styles.profileContainer__details}>
                     <div style={{display:"flex",width:"fit-content",gap:"1.2rem",alignItems:"center"}}>
                        <input type="text" value={userProfile.userId.name} className={styles.nameEdit}
                           onChange={(e)=>setUserProfile({...userProfile,userId:{...userProfile.userId,name:e.target.value}})} />
                        <p>{userProfile.userId.username}</p>
                     </div>
                     <div>
                        <textarea rows={Math.max(3, Math.ceil(userProfile.bio.length / 80))} value={userProfile.bio}
                           onChange={(e)=>setUserProfile({...userProfile,bio:e.target.value})} style={{width:"100%"}}>
                        </textarea>
                     </div>
                  </div>
                  <div>
                     <h3>Recent Activity</h3>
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
                  <div>
                     <button onClick={() => {
                        setIsModalOpen(true);
                     }} className={styles.addWorkButton}>Add Work</button>
                  </div>
                  {JSON.stringify(userProfile) !== JSON.stringify(authState.user) && 
                     <div onClick={()=>updateProfileData()} className={styles.connectedBtn}>Update Profile</div>
                  }
               </div>
            }
            {isModalOpen && <div onClick={() => {
               setIsModalOpen(false);
            }} className={styles.commentsContainer}>
               <div onClick={(e) => e.stopPropagation()} className={styles.allCommentsContainer}>
                  <input name="company" placeholder="Enter Company" onChange={handleInputChange} />
                  <input name="position" placeholder="Enter Position" onChange={handleInputChange} />
                  <input name="years" placeholder="Enter years" onChange={handleInputChange} />
                  <button onClick={handleAddWork}>Add</button>
               </div>
            </div>
            }
         </DashboardLayout>
      </UserLayout>
   );
}