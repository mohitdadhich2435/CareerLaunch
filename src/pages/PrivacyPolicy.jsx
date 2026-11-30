import MainLayout from "../layouts/MainLayout";
import PrivacyHero from "../Component/privacyPolicy/PrivacyHero/PrivacyHero";
import PrivacyBody from "../Component/privacyPolicy/PrivacyBody/PrivacyBody";

function PrivacyPolicy() {
  return (
    <>
      <MainLayout>
        <PrivacyHero />
        <PrivacyBody />
      </MainLayout>
    </>
  )
}
export default PrivacyPolicy;