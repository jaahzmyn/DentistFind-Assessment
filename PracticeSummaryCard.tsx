import React from "react";

export type PracticeSummary = {
id: string;
Name: string;
City: string;
Country: string;
Newpatientsthismomth: number;
Appointmentrequests: number;
Conversionrate: number;
Monthlytrend: number[]; // length 6
};


type PerformanceStatus = "high" | "stable" | "risk";


interface PracticeSummaryCardProps {
practice: PracticeSummary;
}


const getStatus = (conversionRate: number): PerformanceStatus => {
if (conversionRate >= 20) return "high";
if (conversionRate < 10) return "risk";
return "stable";
};

export const PracticeSummaryCard: React.FC<PracticeSummaryCardProps> = ({ practice }) => {
const status = getStatus(practice.Conversionrate);


return (
<div className={`card card--${status}`}>
{/* Header */}
<header className="card__header">
<h2>{practice.Name}</h2>
<span>{practice.City}, {practice.Country}</span>
</header>


{/* Metrics */}
<section className="card__metrics">
<div>
<strong>{practice.Newpatientsthismomth}</strong>
<p>New Patients</p>
</div>
<div>
<strong>{practice.Appointmentrequests}</strong>
<p>Appointments</p>
</div>
<div>
<strong>{practice.Conversionrate}%</strong>
<p>Conversion</p>
</div>
</section>


{/* Trend */}
<section className="card__trend">
{practice.Monthlytrend.map((value, index) => (
<div key={index} className="trend-bar" style={{ height: `${value}%` }} />
))}
</section>

{/* Recommendations */}
<section className="card__recommendations">
<h4>Recommendations</h4>
<ul>
{status === "high" && (
<>
<li>Increase budget on top-performing channels</li>
<li>Maintain current conversion strategy</li>
</>
)}
{status === "stable" && (
<>
<li>Experiment with new acquisition campaigns</li>
<li>Optimize appointment follow-ups</li>
</>
)}
{status === "risk" && (
<>
<li>Audit booking and follow-up process</li>
<li>Review underperforming channels</li>
</>
)}
</ul>
</section>
</div>
);
};