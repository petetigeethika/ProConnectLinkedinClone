import { useRouter } from "next/router";
import styles from "../styles/Home.module.css";
import UserLayout from "@/config/layout/UserLayout";

export default function Home() {
   const router = useRouter();
   return (
      <UserLayout>
         <div className={styles.container}>
            <div className={styles.mainContainer}>
               <div className={styles.mainContainer__left}>
                  <p>Connect with friends without Exaggeration</p>
                  <p>A True social media platforms,with stories no blufs!</p>
                  <div onClick={() => {
                     router.push("/login")
                  }} className={styles.buttonJoin}>Join Now</div>
               </div>
               <div className={styles.mainContainer__right}>
                  <img src="/dashboard.jpg" alt="home"/>
               </div>
            </div>
         </div>
      </UserLayout>
   )
}