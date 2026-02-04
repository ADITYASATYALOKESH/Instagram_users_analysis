import { Bar } from "react-chartjs-2";

const UsageBar = ({ usage }) => {
    const data = {
        labels: Object.keys(usage),
        datasets: [{
            label: "Active Users",
            data: Object.values(usage),
            backgroundColor: "#F59E0B"
        }]
    };

    return <Bar data={data} />;
};

export default UsageBar;
