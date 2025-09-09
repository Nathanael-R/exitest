import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { InfoTableColumn } from "@/components/ui/info-table";

function FeedbackMapping() {
  const columns: InfoTableColumn<{
    idea: string;
    timestamp: string;
    avgReaction: string;
    teamTitle: string;
    teamList: string;
    topReaction: string;
  }>[] = [
    { header: "Idea", accessor: "idea" },
    { header: "Timestamp", accessor: "timestamp" },
    { header: "Average Reaction", accessor: "avgReaction" },
    {
      header: "Team Reaction",
      accessor: { title: "teamTitle", description: "teamList" },
    },
    { header: "Top Reaction", accessor: "topReaction" },
  ];

  const data = [1, 2, 3].map(() => ({
    idea: "Cut Internal Ops Budget",
    timestamp: "00:45 - 01:17",
    avgReaction: "Positive",
    teamTitle: "Brian - Engaged",
    teamList: "Alex - Concerned, Kelly - Interested",
    topReaction: "Alex - Feels Risky",
  }));

  return (
    <Card className="border-white/20 rounded-2xl backdrop-blur-md bg-white/5">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white">
          5.2 - Feedback Mapping on Strategic Ideas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <InfoTable columns={columns} data={data} />
      </CardContent>
    </Card>
  );
}

export default FeedbackMapping;
