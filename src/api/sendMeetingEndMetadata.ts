import { WORKFLOW_END_CONVERSATION_ENDPOINT } from '@/config';

interface MeetingEndMetadata {
  conversation_id: string;
  end_time: string; // ISO string
  end_strategy: 'button_clicked' | 'page_reload' | 'participant_left' | 'timeout';
  user_id?: string;
  user_agent: string;
  language?: string; // Add language code to the metadata
}

export const sendMeetingEndMetadata = async (metadata: MeetingEndMetadata) => {
  try {
    const response = await fetch(WORKFLOW_END_CONVERSATION_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(metadata),
    });

    if (!response.ok) {
      throw new Error(`Failed to send meeting end metadata: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error sending meeting end metadata:', error);
    throw error;
  }
};

export const cacheMeetingEndMetadata = async (metadata: MeetingEndMetadata) => {
  try {
    // Use Cache API instead of localStorage
    const cache = await caches.open('meeting-end-metadata-cache');
    const cachedResponse = await cache.match('pendingMeetingEndMetadata');
    const cachedData = cachedResponse ? await cachedResponse.json() : [];
    const pendingMetadata: MeetingEndMetadata[] = cachedData || [];
    
    // Add new metadata
    pendingMetadata.push(metadata);
    
    // Save back to Cache API
    await cache.put('pendingMeetingEndMetadata', new Response(JSON.stringify(pendingMetadata)));
    
    return true;
  } catch (error) {
    console.error('Error caching meeting end metadata:', error);
    return false;
  }
};

export const sendCachedMeetingEndMetadata = async () => {
  try {
    // Use Cache API instead of localStorage
    const cache = await caches.open('meeting-end-metadata-cache');
    const cachedResponse = await cache.match('pendingMeetingEndMetadata');
    if (!cachedResponse) return;
    
    const pendingMetadata: MeetingEndMetadata[] = await cachedResponse.json();
    
    if (pendingMetadata.length === 0) return;
    
    // Try to send each cached metadata
    const results = await Promise.allSettled(
      pendingMetadata.map(metadata => sendMeetingEndMetadata(metadata))
    );
    
    // Filter out successfully sent items
    const failedMetadata: MeetingEndMetadata[] = [];
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        failedMetadata.push(pendingMetadata[index]);
      }
    });
    
    // Update Cache API with only failed items
    await cache.put('pendingMeetingEndMetadata', new Response(JSON.stringify(failedMetadata)));
    
    return failedMetadata.length;
  } catch (error) {
    console.error('Error sending cached meeting end metadata:', error);
    return -1; // Indicates an error occurred
  }
};
