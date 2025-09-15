import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { InfoTableColumn } from "@/components/ui/info-table";
import { useDeceptionProbability } from "@/data/hooks/useExtendedTruthMatrix";

type DeceptionRow = {
  timestamp: string;
  speech: string;
  intent: string;
  intent_conf: number;
  type: string;
  risk: string;
  facial_expression: string;
  body_language: string;
};
export default function ObjectionAuthenticity({
  conversationId,
}: {
  conversationId: string;
}) {
  const columns: InfoTableColumn<DeceptionRow>[] = [
    {
      header: "Type",
      accessor: "type",
      render: (val) => {
        const v = String(val || "");
        const mismatch = v.toLowerCase() === "mismatch";
        return (
          <span
            className={
              mismatch
                ? `font-semibold text-red-400`
                : `font-semibold text-green-400`
            }
          >
            {v}
          </span>
        );
      },
      cellClassName: "align-middle",
    },
    {
      header: "Timestamp",
      accessor: "timestamp",
      cellClassName: "whitespace-nowrap",
    },
    { header: "Speech", accessor: { title: "speech" } },
    { header: "Facial Expression", accessor: { title: "facial_expression" } },
    { header: "Body Language", accessor: { title: "body_language" } },
    { header: "Confidence Gauge", accessor: "risk" },
  ];

  const { data, isLoading, isError } = useDeceptionProbability(conversationId);

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return <div>Error loading deception probability data</div>;
  }


  return (
    <Card className="mt-4 bg-transparent border border-gray-700/40">
      <CardHeader className="pb-4">
        <CardTitle className="text-white text-lg">
          Objection Authenticity Table
        </CardTitle>
        <p className="text-xs text-white mt-1">
          Highlights moments for speech objection vs. facial/body language
        </p>
      </CardHeader>
      <CardContent className="pt-0">
        <InfoTable<DeceptionRow>
          columns={columns}
          data={(data?.analysis ?? []) as DeceptionRow[]}
        />
        {!data?.analysis?.length && (
          <p className="text-xs text-gray-400 mt-2">
            No deception events found.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
