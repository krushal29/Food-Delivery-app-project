import Layout from "../../component/layout/Layout";
import HeroSection from "../../component/heroSection/HeroSection";
import OurServices from "../../component/OurServices/OurServices";
import DiscoverMenu from "../../component/discoverMenu/DiscoverMenu";
import Offers from "../../component/offers/Offers";

const Home = () => {
  return (
    <Layout>
      <HeroSection />
      <OurServices />
      <DiscoverMenu/>
      <Offers/>
    </Layout>
  );
};

export default Home;
