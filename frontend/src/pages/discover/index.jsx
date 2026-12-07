import DashboardLayout from "@/config/layout/DashboardLayout";
import UserLayout from "@/config/layout/UserLayout"
import { getAllUsers } from "@/config/Redux/action/authAction";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import styles from "./index.module.css";
import { useRouter } from "next/router";
import { baseURL } from "@/clientServer";

export default function discover() {
   const authState = useSelector((state) => state.auth);
   const dispatch = useDispatch();
   const router = useRouter();
   useEffect(() => {
      if (!authState.allProfilesFetched) {
         dispatch(getAllUsers());
      }
   },[])
   return (
      <UserLayout>
         <DashboardLayout>
            <div>
               <h3>Discover Page</h3>
               <div className={styles.allUserProfile}>
                  {authState.allProfilesFetched && authState.all_users.map((user) => {
                     return (
                        <div onClick={() => {
                           router.push(`/view_profile/${user.userId.username}`)
                        }} className={styles.userCard}>
                           <img className={styles.userCard__image } width={200} src={`${baseURL}/${user.userId.profilePicture}`} alt="profile" />
                           <h1>{user.userId.name}</h1>
                           <p>{user.userId.username}</p>
                        </div>
                     );
                  })}
               </div>
            </div>
         </DashboardLayout>
      </UserLayout>
   );
}