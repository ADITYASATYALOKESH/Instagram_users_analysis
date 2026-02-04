import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const GenderPie = ({ gender }) => {
  if (!gender) return null;

  const data = {
    labels: ["Male", "Female", "Other"],
    datasets: [{
      data: [gender.male, gender.female, gender.other],
      backgroundColor: ["#4F46E5", "#EC4899", "#22C55E"]
    }]
  };

  return <Pie data={data} />;
};


export default GenderPie;
