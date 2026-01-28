import {PracticeSummaryCard} from "./PracticeSummaryCard"; 
import {PracticeDashboard } from "./PracticeDashboard"; // adjust path
import type { PracticeSummary } from "./PracticeSummaryCard";

function App() {
  const sampleData: PracticeSummary[] = [
    {
      id: "1",
      Name: "Bright Smile Dental",
      City: "Lagos",
      Country: "Nigeria",
      Newpatientsthismomth: 42,
      Appointmentrequests: 88,
      Conversionrate: 24,
      Monthlytrend: [40, 55, 60, 70, 65, 80],
    },
    {
      id: "2",
      Name: "CarePlus Dental",
      City: "Abuja",
      Country: "Nigeria",
      Newpatientsthismomth: 18,
      Appointmentrequests: 50,
      Conversionrate: 9,
      Monthlytrend: [60, 50, 45, 40, 35, 30],
    },
  ];

  return (
    <div className="App">
      <PracticeSummaryCard practice={sampleData[0]} />

      <h1>Practice Summary Dashboard</h1>
      <PracticeDashboard practices={sampleData} />

     
       
    </div>
  );
}

export default App;
