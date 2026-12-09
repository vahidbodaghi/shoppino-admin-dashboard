import SectionTitle from "../../components/common/SectionTitle";
import Button from "../../components/common/Button/Button";

import Summaries from "../../features/Summarise/Summarise";
import RevenueChart from "../../features/DetailsCharts/RevenueChart";
import DashboardStatistics from "../../features/DetailsCharts/DashboardStatistics";
import TicketsOverview from "../../features/DetailsCharts/TicketsOverview";

function Home() {
  return (
    <>
      <SectionTitle
        title="Dashboard"
        Buttons={<Button to="products">Add Product</Button>}
      />

      <Summaries />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 my-8">
        <RevenueChart />
        <DashboardStatistics />
      </div>
      <TicketsOverview />
    </>
  );
}

export default Home;
