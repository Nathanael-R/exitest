import Challenges from "./challenges";
import TopicsComp from "./topics";

export default function StudentProgressEngagement() {
  return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 w-full mt-5">
        <TopicsComp />
        <Challenges />
      </div>
  );
}
