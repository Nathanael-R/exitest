import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function UserVisualFeedback() {
  return (
    <Card className="bg-brand-primary border-brand-border">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white">
          6.3 - Combine Visual + Verbal Feedback
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="relative bg-gray-800 rounded-lg overflow-hidden aspect-video">
              <img
                src="/person-with-glasses-and-face-tracking-overlay.jpg"
                alt="Video feed with facial analysis"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-2">
              {[1, 2, 3].map((_, index) => (
                <div
                  key={index}
                  className="w-20 rounded-lg h-12 bg-gray-700 overflow-hidden"
                >
                  <img
                    src={`/participant-avatar-.jpg?height=48&width=48&query=participant avatar ${
                      index + 1
                    }`}
                    alt={`Participant ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <div className="text-white space-x-1">
                <span className="text-gray-400">00:01:30</span>
                <span>-</span>
                <span>
                  The participant says they understand, but their body
                  language—looking down, frowning, and touching jaw shows
                  confusion.
                </span>
              </div>

              <div className="text-white space-x-1">
                <span className="text-gray-400">00:02:30</span>
                <span>-</span>
                <span>
                  The subject says they understand, but their body
                  language—looking down, frowning, and touching jaw shows
                  confusion.
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default UserVisualFeedback;
