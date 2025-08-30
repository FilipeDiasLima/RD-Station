
function RecommendationList({ recommendations }) {
  return (
    <div className='flex flex-col border border-gray-300 rounded-lg p-4 h-full'>
      <h2 className="text-lg font-bold mb-4">Lista de Recomendações:</h2>

      {recommendations.length === 0 && <p>Nenhuma recomendação encontrada.</p>}

      <ul>
        {recommendations.map((recommendation, index) => (
          <li key={index} className="mb-2 border-b border-gray-300 p-2 pb-2">
            {recommendation.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecommendationList;
