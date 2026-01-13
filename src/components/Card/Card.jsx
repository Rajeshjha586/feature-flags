import React from "react";

import "./Card.css";

const Card = React.forwardRef(function Card({ className = "", ...props }, ref) {
  return <div ref={ref} className={`card ${className}`} {...props} />;
});
Card.displayName = "Card";

const CardHeader = React.forwardRef(function CardHeader(
  { className = "", ...props },
  ref
) {
  return <div ref={ref} className={`card-header ${className}`} {...props} />;
});
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(function CardTitle(
  { className = "", ...props },
  ref
) {
  return <h3 ref={ref} className={`card-title ${className}`} {...props} />;
});
CardTitle.displayName = "CardTitle";

export { Card, CardHeader, CardTitle };
