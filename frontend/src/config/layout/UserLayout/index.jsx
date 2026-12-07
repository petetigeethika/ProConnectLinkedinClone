import Navbar from "@/config/components/Navbar";
export default function UserLayout({ children }) {
   return (
      <div>
         <Navbar/>
         {children}
      </div>
   );
}