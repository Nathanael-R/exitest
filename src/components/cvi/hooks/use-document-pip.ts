import { useState, useEffect, useCallback, RefObject } from 'react';

declare global {
  interface DocumentPictureInPicture {
    requestWindow(options?: { width?: number; height?: number }): Promise<Window>;
    window?: Window;
    addEventListener: (type: 'enter' | 'leave', listener: (ev?: Event) => unknown) => void;
    removeEventListener: (type: 'enter' | 'leave', listener: (ev?: Event) => unknown) => void;
  }

  interface Window {
    documentPictureInPicture?: DocumentPictureInPicture;
  }
}

export function useDocumentPIP<T extends HTMLElement>(pipElementRef: RefObject<T | null>) {
  const [isPipSupported, setIsPipSupported] = useState(false);
  const [isPipActive, setIsPipActive] = useState(false);

  useEffect(() => {
    setIsPipSupported('documentPictureInPicture' in window);
  }, []);

  const copyStyles = useCallback((destination: Document) => {
    [...document.styleSheets].forEach((styleSheet) => {
      try {
        const cssRules = [...styleSheet.cssRules].map((rule) => rule.cssText).join('');
        const style = document.createElement('style');
        style.textContent = cssRules;
        destination.head.appendChild(style);
      } catch {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.type = styleSheet.type;
        link.media = styleSheet.media.mediaText;
        link.href = styleSheet.href ?? '';
        destination.head.appendChild(link);
      }
    });
  }, []);

    const enterPip = useCallback(async () => {
    if (!isPipSupported || !pipElementRef.current || window.documentPictureInPicture?.window) {
      return;
    }

    const pipContainer = pipElementRef.current;
    const originalParent = pipContainer.parentElement;

    const newPipWindow = await window.documentPictureInPicture!.requestWindow({
      width: pipContainer.scrollWidth,
      height: pipContainer.scrollHeight,
    });

    copyStyles(newPipWindow.document);
    newPipWindow.document.body.append(pipContainer);

    newPipWindow.addEventListener('pagehide', () => {
      if (originalParent) {
        originalParent.append(pipContainer);
      }
    });
  }, [isPipSupported, pipElementRef, copyStyles]);

  const togglePip = useCallback(async () => {
    if (window.documentPictureInPicture?.window) {
      window.documentPictureInPicture.window.close();
    } else {
      await enterPip();
    }
  }, [enterPip]);

  useEffect(() => {
    const handleEnter = () => setIsPipActive(true);
    const handleLeave = () => setIsPipActive(false);

    window.documentPictureInPicture?.addEventListener('enter', handleEnter);
    window.documentPictureInPicture?.addEventListener('leave', handleLeave);

    return () => {
      window.documentPictureInPicture?.removeEventListener('enter', handleEnter);
      window.documentPictureInPicture?.removeEventListener('leave', handleLeave);
    };
  }, []);

  return { isPipSupported, isPipActive, togglePip, enterPip };
}
