declare namespace JSX {
  interface IntrinsicElements {
    "elevenlabs-convai": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        "agent-id": string;
        ref?: React.Ref<HTMLElement>;
      },
      HTMLElement
    >;
  }
}
