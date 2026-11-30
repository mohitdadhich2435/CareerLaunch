import MainLayout from "../layouts/MainLayout";
import TermsHero from "../Component/termsCondition/TermsHero/TermsHero";
import TermsBody from "../Component/termsCondition/TermsBody/TermsBody";


function TermsCondition() {
  return (
    <>
      <MainLayout>
        <TermsHero />
        <TermsBody />
      </MainLayout>
    </>
  )
}
export default TermsCondition;