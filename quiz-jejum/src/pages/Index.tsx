import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Queima Jejum - Quiz Personalizado";
  }, []);

  return (
    <iframe
      src="/quiz.html"
      title="Quiz Queima Jejum"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
      }}
    />
  );
};

export default Index;
