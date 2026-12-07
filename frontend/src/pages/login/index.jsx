import UserLayout from "@/config/layout/UserLayout";
import { React, useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import styles from "./styles.module.css";
import { registerUser, loginUser } from "@/config/Redux/action/authAction";
import { emptyMessage } from "@/config/Redux/Reducer/authReducer";
import { baseURL } from "@/clientServer";

export default function LoginComponent() {
   const authState = useSelector((state) => state.auth);
   const router = useRouter();
   const dispatch = useDispatch();

   const [userLoginMethod, setUserLoginMethod] = useState(false);
   const [email, setEmailAddress] = useState("");
   const [name, setName] = useState("");
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");

   useEffect(() => {
      if (authState.loggedIn) {
         router.push("/dashboard");
      }
   }, [authState.loggedIn]);
   useEffect(() => {
      if (localStorage.getItem("token")) {
         router.push("/dashboard");
      }
   }, []);
   useEffect(() => {
      dispatch(emptyMessage());
   },[userLoginMethod])

   const handleRegister = () => {
      console.log("Registering....");
      dispatch(registerUser({ name, email, username, password }));
   }
   const handleLogin = () => {
      console.log("Logging....");
      dispatch(loginUser({ email, password }));
   }
   
   return (
      <UserLayout>
         <div className={styles.container}>
            <div className={styles.cardContainer}>
               <div className={styles.cardContainer__left}>
                  <p className={styles.cardleft_heading}>{userLoginMethod ? "Sign In" : "Sign Up"}</p>
                  <p style={{ color:authState.isError ?"red":"green"}}>{authState.message}</p>
                  <div className={styles.inputContainer}>
                     {!userLoginMethod && <div className={styles.inputRow}>
                         <input onChange={(e)=>setUsername(e.target.value)} className={styles.inputField} type="text" placeholder="username" />
                        <input onChange={(e)=>setName(e.target.value) } className={styles.inputField} type="text" placeholder="name"/>
                     </div>
                     }
                     <input onChange={(e)=>setPassword(e.target.value) }className={styles.inputField} type="text" placeholder="Password" />
                     <input onChange={(e)=>setEmailAddress(e.target.value) }className={styles.inputField} type="text" placeholder="Email" />
                     
                     <div onClick={() => {
                        if (userLoginMethod) {
                           handleLogin();
                        } else {
                           handleRegister();
                        }
                     }} className={styles.buttonWithOutline}>
                        <p>{userLoginMethod ? "Sign In":"Sign Up"}</p>
                     </div>
                  </div>
               </div>
               <div className={styles.cardContainer__right}>
                  <p>{userLoginMethod ? "Don't have an Account?":"Already have an Account?"}</p>
                  <div onClick={() => {
                     setUserLoginMethod(!userLoginMethod)
                     }} style={{color:"black",textAlign:"center"}} className={styles.buttonWithOutline}>
                     <p>{userLoginMethod ? "Sign Up":"Sign In"}</p>
                  </div>
               </div>
            </div>
         </div>
      </UserLayout>
   );
}