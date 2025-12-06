import React from "react";

export const renderTranslatedHtml = (text: string): React.ReactNode => {
  if (!text) return null;
  
  // Regular expression to match both <b> and <strong> tags (non-greedy)
  const tagRegex = /<(b|strong)>(.*?)<\/\1>/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  // Find all matches
  while ((match = tagRegex.exec(text)) !== null) {
    // Add text before the tag
    if (match.index > lastIndex) {
      parts.push(<React.Fragment key={`text-${key++}`}>{text.substring(lastIndex, match.index)}</React.Fragment>);
    }
    // Add the bold content
    parts.push(<strong key={`bold-${key++}`}>{match[2]}</strong>);
    lastIndex = tagRegex.lastIndex;
  }

  // Add remaining text after the last tag
  if (lastIndex < text.length) {
    parts.push(<React.Fragment key={`text-${key++}`}>{text.substring(lastIndex)}</React.Fragment>);
  }

  // If no tags were found, return the text as-is
  if (parts.length === 0) {
    return <>{text}</>;
  }

  // Return the parts
  return <>{parts}</>;
};

