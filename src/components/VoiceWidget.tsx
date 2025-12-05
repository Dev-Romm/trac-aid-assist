import { useEffect, useState } from 'react';
import { Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function VoiceWidget() {
  const [widgetLoaded, setWidgetLoaded] = useState(false);

  useEffect(() => {
    // Load ElevenLabs ConvAI widget only once
    const loadWidget = () => {
      if (document.querySelector('script[src*="elevenlabs"]')) {
        setWidgetLoaded(true);
        return;
      }
      
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
      script.async = true;
      script.type = 'text/javascript';
      script.onload = () => setWidgetLoaded(true);
      document.body.appendChild(script);
    };

    loadWidget();
  }, []);

  useEffect(() => {
    if (widgetLoaded) {
      // Create the custom element after script loads
      const container = document.getElementById('voice-widget-container');
      if (container && !container.querySelector('elevenlabs-convai')) {
        const widget = document.createElement('elevenlabs-convai');
        widget.setAttribute('agent-id', 'agent_7201kbpzs9jgfvcvhstxaf1crf4f');
        container.appendChild(widget);
      }
    }
  }, [widgetLoaded]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div id="voice-widget-container" className="relative">
        {/* ElevenLabs ConvAI Widget will be injected here */}
      </div>
      
      {!widgetLoaded && (
        <Button
          variant="hero"
          size="icon"
          className="h-14 w-14 rounded-full shadow-lg animate-pulse-glow"
          title="Loading Voice Assistant..."
        >
          <Mic className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
}
