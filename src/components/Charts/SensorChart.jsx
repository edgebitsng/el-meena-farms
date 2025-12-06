import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const SensorChart = () => {
    const data = {
        labels: ['10:00', '11:00', '12:00'],
        datasets: [{
            label: 'Moisture',
            data: [42, 43, 41],
            borderColor: '#2E7D32',
            backgroundColor: 'rgba(46, 125, 50, 0.1)',
        }]
    };

    return <Line data={data} />;
};

export default SensorChart;