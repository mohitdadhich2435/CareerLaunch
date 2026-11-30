import Header from "../Component/Header/Header";
import Footer from "../Component/Footer/Footer";
function MainLayout({ children }){
  return (
    <>
      <Header />
      <main>{ children }</main>
      <Footer />
    </>
  )
}
export default MainLayout;