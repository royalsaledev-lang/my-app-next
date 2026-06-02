import Footer from "@/components/auth/Footer";
import Header from "@/components/auth/Header";

export default function AuthLayout({children}) {
  return (
  <>
      <Header></Header>
      {children}
     <Footer></Footer>
       
   </>
  );
}
