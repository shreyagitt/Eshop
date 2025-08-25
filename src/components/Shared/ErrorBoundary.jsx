import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error("Component crashed:", this.props.name || "Unknown", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 12, background: "rgba(244,44,55,0.08)", borderRadius: 12, margin: "12px 0" }}>
          <strong>{this.props.name || "Section"}</strong> failed to render.
        </div>
      );
    }
    return this.props.children;
  }
}