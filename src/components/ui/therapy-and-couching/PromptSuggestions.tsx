import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PromptSuggestion {
  timestamp: string;
  emotion: string;
  suggestedPrompt: string;
}

interface ApiResponse {
  _id: string;
  conversationId: string;
  recommendations: PromptSuggestion[];
}

interface PromptSuggestionsProps {
  conversationId: string;
}

export function PromptSuggestions({ conversationId }: PromptSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<PromptSuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          'https://n8n-nzgas-u27047.vm.elestio.app/webhook/a3087b29-df67-4c70-a1d3-db8bb0cd59c6',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conversationId }),
          }
        );
    
        if (!response.ok) {
          const errorText = await response.text();
          console.error('API Error Response:', {
            status: response.status,
            statusText: response.statusText,
            body: errorText
          });
          throw new Error(`HTTP error! status: ${response.status}`);
        }
    
        const responseText = await response.text();
        // console.log('Raw API Response:', responseText); // Log the raw response
        
        if (!responseText.trim()) {
          setError('No data available from the server. The response was empty.');
          setSuggestions([]);
          return;
        }
    
        const result: ApiResponse = JSON.parse(responseText);
        setSuggestions(result.recommendations || []);
      } catch (err: any) {
        console.error('Error in fetchData:', {
          error: err,
          message: err.message,
          name: err.name
        });
        // Only set error if it's not already set (to preserve the empty response message if that was the case)
        setError(prevError => prevError || 'Failed to load prompt suggestions. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [conversationId]);

  const formatTime = (timeString: string) => {
    // If the time string is already in HH:MM format, return it as is
    if (/^\d{1,2}:\d{2}$/.test(timeString)) {
      return timeString;
    }
    
    // Fallback for any other time format (though we don't expect any with the current data)
    try {
      // Try to parse as a date string
      const date = new Date(timeString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        });
      }
    } catch (e) {
      console.warn('Could not parse time string:', timeString);
    }
    
    // If all else fails, return the original string
    return timeString;
  };

  if (loading) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">7.4.2 – Post-Session Prompt Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-gray-400 text-center py-4">Loading suggestions...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">7.4.2 – Post-Session Prompt Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-red-400 text-center py-4">{error}</div>
        </CardContent>
      </Card>
    );
  }

  if (suggestions.length === 0) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">7.4.2 – Post-Session Prompt Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-gray-400 text-center py-4">No prompt suggestions available</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
      <CardHeader>
        <CardTitle className="text-white">7.4.2 – Post-Session Prompt Suggestions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto border border-white/20 rounded-2xl">
          {/* Desktop Table */}
          <div className="hidden md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 px-4 text-gray-300 w-1/3">Timestamp</th>
                  <th className="text-left py-3 px-4 text-gray-300 w-1/3">Emotion</th>
                  <th className="text-left py-3 px-4 text-gray-300 w-1/3">Suggested Prompt</th>
                </tr>
              </thead>
              <tbody className="text-gray-400">
                {suggestions.map((suggestion, index) => (
                  <tr key={index} className="border-b border-white/20 hover:bg-white/5">
                    <td className="py-3 px-4">{formatTime(suggestion.timestamp)}</td>
                    <td className="py-3 px-4 capitalize">{suggestion.emotion}</td>
                    <td className="py-3 px-4">{suggestion.suggestedPrompt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="bg-white/5 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-white">{formatTime(suggestion.timestamp)}</span>
                  <span className="px-2 py-1 bg-white/10 rounded-full text-xs text-white capitalize">
                    {suggestion.emotion}
                  </span>
                </div>
                <p className="text-sm text-gray-300">{suggestion.suggestedPrompt}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
