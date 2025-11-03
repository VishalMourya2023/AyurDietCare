import AyurvedaInputs from '../Components/AyurvedaInputs';
import DietPlanPage from '../Components/DietPlanPage';
import DietSummaryCard from '../Components/DietSummaryCard';
import GenerateDietPlans from '../Components/GenerateDietPlans';
import Header from '../Components/Header'
import Layout from '../Components/Layout';

export default function GenerateDietPlan() {
  return (
    <div>
      <GenerateDietPlans/>
      <AyurvedaInputs/>
      {/* <DietSummaryCard/> */}
      <DietPlanPage/>
    </div>
  );
}
