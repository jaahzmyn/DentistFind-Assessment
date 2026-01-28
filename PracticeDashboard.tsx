import React from "react";
import { PracticeSummaryCard} from "./PracticeSummaryCard";
import type { PracticeSummary } from "./PracticeSummaryCard";

interface PracticeDashboardProps {
  practices: PracticeSummary[];
}

export const PracticeDashboard: React.FC<PracticeDashboardProps> = ({ practices }) => {
  return (
    <div className="dashboard">
      {practices.slice(0, 2).map((practice) => (
        <PracticeSummaryCard key={practice.id} practice={practice} />
      ))}
    </div>
  );
};
