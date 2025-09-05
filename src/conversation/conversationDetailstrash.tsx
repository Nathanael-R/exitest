"use client";

import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { fetchConversationDetails } from "@/api/conversation";

// Using your original import for data fetching

interface ConversationDetailsResponse {
  _id: string;
  confidence: number;
  emotional_state: string;
  email: string;
  displayName: string;
  user_id: string;
  facial_expression: string;
  timestamp: string | { $toDate: string }; // Allow timestamp to be string or object
  conversationId: string;
  toolName: string;
  frames: { data: string; mime_type: string }[];
}

interface FrameCarouselProps {
  frames: { data: string; mime_type: string }[];
}

function FrameCarousel({ frames }: FrameCarouselProps) {
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  const goToNextFrame = () => {
    setCurrentFrameIndex((prevIndex) => (prevIndex + 1) % frames.length);
  };

  const goToPreviousFrame = () => {
    setCurrentFrameIndex(
      (prevIndex) => (prevIndex - 1 + frames.length) % frames.length
    );
  };

  if (frames.length === 0) {
    return (
      <Card className="w-full bg-gray-50 border-dashed border-2 border-gray-200 flex items-center justify-center h-64 text-muted-foreground">
        <div className="flex flex-col items-center gap-2">
          <ImageIcon className="h-8 w-8 text-gray-400" />
          <p>No frames available for this session.</p>
        </div>
      </Card>
    );
  }

  const currentFrame = frames[currentFrameIndex];

  return (
    <Card className="w-full shadow-lg">
      <CardContent className="p-4 flex flex-col items-center space-y-4">
        <div className="relative w-full max-w-3xl aspect-video bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-gray-200">
          <img
            src={`data:${currentFrame.mime_type};base64,${currentFrame.data}`}
            alt={`Frame ${currentFrameIndex + 1}`}
            className="object-contain w-full h-full"
          />
        </div>
        <div className="flex items-center justify-between w-full max-w-3xl">
          <Button
            variant="outline"
            size="icon"
            onClick={goToPreviousFrame}
            disabled={frames.length <= 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">
            Frame {currentFrameIndex + 1} of {frames.length}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={goToNextFrame}
            disabled={frames.length <= 1}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ConversationDetails() {
  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const params = useParams<{ id: string }>();
  const id = params.id;
  const [details, setDetails] = useState<ConversationDetailsResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allFrames, setAllFrames] = useState<
    { data: string; mime_type: string }[]
  >([]);

  useEffect(() => {
    if (id) {
      const loadDetails = async () => {
        try {
          const data = await fetchConversationDetails(id);
          console.log("Fetched data:", data);
          setDetails(data);

          // Aggregate all frames from all detail entries
          const aggregatedFrames = data.flatMap(
            (detail: { frames: any }) => detail.frames
          );
          setAllFrames(aggregatedFrames);

          setLoading(false);
        } catch (err) {
          console.error("Error fetching conversation details:", err);
          setError(err instanceof Error ? err.message : String(err));
          setLoading(false);
        }
      };
      loadDetails();
    }
  }, [id]);

  if (!id) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <p className="text-red-600">Invalid conversation ID.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-6 max-w-4xl mx-auto text-center">
        Loading conversation details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  // Helper function to format timestamp
  const formatTimestamp = (timestamp: string | { $toDate: string }) => {
    if (typeof timestamp === "string") {
      return timestamp;
    } else if (
      timestamp &&
      typeof timestamp === "object" &&
      "$toDate" in timestamp
    ) {
      return timestamp.$toDate; // Extract the date string from $toDate
    }
    return "Invalid timestamp"; // Fallback for unexpected formats
  };

  // Pagination logic
  const totalItems = details.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const showPagination = totalItems > 5;
  const paginatedDetails = showPagination
    ? details.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
      )
    : details;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <Link
        to="/"
        className="inline-flex items-center text-blue-600 hover:text-blue-800 transition font-medium"
      >
        <ChevronLeft className="h-4 w-4 mr-1" /> Back to Conversations
      </Link>

      {/* <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-3xl font-extrabold text-gray-800">
            <span role="img" aria-label="Output log icon">
              📤
            </span>{" "}
            Output Log — Session: <span className="text-blue-600">{id}</span>
          </CardTitle>
          <CardDescription className="text-gray-600 mt-2 max-w-2xl">
            A structured log of behavioral data with timestamps. This data can be displayed in a timeline, used for
            visual heatmaps, queried for behavioral patterns, or pushed to CRM as tags like “engaged”, “hesitant”, etc.
          </CardDescription>
        </CardHeader>
      </Card> */}

      {/* Frame Carousel displayed prominently at the top */}
      <FrameCarousel frames={allFrames} />

      {/* Structured Log Table */}
      <Card className="shadow-lg">
        <CardContent className="p-0">
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                    Session ID
                  </TableHead>
                  <TableHead className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                    Timestamp
                  </TableHead>
                  <TableHead className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                    Facial Expression
                  </TableHead>
                  <TableHead className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                    Emotion
                  </TableHead>
                  <TableHead className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                    Confidence
                  </TableHead>
                  <TableHead className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                    User
                  </TableHead>
                  {/* Removed Tool and Frames columns from table */}
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-gray-100">
                {paginatedDetails.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-8 text-muted-foreground"
                    >
                      No details found for this session.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedDetails.map((detail) => (
                    <TableRow
                      key={detail._id}
                      className="hover:bg-blue-50 transition"
                    >
                      <TableCell className="px-4 py-3 whitespace-nowrap text-sm text-gray-800 font-mono">
                        {detail._id}
                      </TableCell>
                      <TableCell className="px-4 py-3 whitespace-nowrap text-sm text-gray-800 font-mono">
                        {formatTimestamp(detail.timestamp)}
                      </TableCell>
                      <TableCell
                        className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 max-w-[120px] overflow-hidden text-ellipsis cursor-pointer"
                        title={detail.facial_expression}
                      >
                        <span className="block overflow-hidden text-ellipsis whitespace-nowrap">
                          {detail.facial_expression}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                        {detail.emotional_state}
                      </TableCell>
                      <TableCell className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                        {(detail.confidence * 100).toFixed(2)}%
                      </TableCell>
                      <TableCell className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                        <span className="font-semibold">
                          {detail.displayName}
                        </span>
                        <span className="block text-xs text-gray-400">
                          {detail.email}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination Controls */}
      {showPagination && (
        <div className="flex items-center justify-center gap-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Prev
          </Button>
          {Array.from({ length: totalPages }, (_, i) => (
            <Button
              key={i + 1}
              variant={currentPage === i + 1 ? "default" : "outline-solid"}
              size="sm"
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}

      {/* Additional sections as per the image's bullet points */}
      {/* <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-800">Data Utilization</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Displayed in a timeline</li>
            <li>Used for visual heatmap generation</li>
            <li>Queried for behavioral patterns</li>
            <li>Pushed to CRM as “engaged”, “hesitant”, or other tags</li>
          </ul>
        </CardContent>
      </Card> */}
    </div>
  );
}
