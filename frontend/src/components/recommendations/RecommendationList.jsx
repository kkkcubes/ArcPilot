import RecommendationCard from "./RecommendationCard";
import RecommendationEmpty from "./RecommendationEmpty";

function RecommendationList({
  recommendations,
  onApprove,
  onDelete,
}) {
  if (!recommendations || recommendations.length === 0) {
    return <RecommendationEmpty />;
  }

  return (
    <div className="space-y-5">
      {recommendations.map((recommendation) => (
        <RecommendationCard
    key={recommendation.id}
    recommendation={recommendation}
    onApprove={onApprove}
    onDelete={onDelete}
/>
      ))}
    </div>
  );
}

export default RecommendationList;