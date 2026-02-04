import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

const AgeBar = ({ ageGroup }) => {
    const data = {
        labels: Object.keys(ageGroup),
        datasets: [{
            label: "Users",
            data: Object.values(ageGroup),
            backgroundColor: "#6366F1"
        }]
    };

    return <Bar data={data} />;
};

export default AgeBar;
