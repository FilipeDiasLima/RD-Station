// getRecommendations.js

const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [] },
  products
) => {
  /**
   * Crie aqui a lógica para retornar os produtos recomendados.
   */

  if (!products || products.length === 0) {
    return [];
  }

  const { selectedPreferences = [], selectedFeatures = [], selectedRecommendationType } = formData;

  if (!selectedPreferences.length && !selectedFeatures.length) {
    return [];
  }

  // Contar quantas funcionalidades e preferências batem com o produto para conseguir rankear os produtos
  const productsWithScores = products.map(product => {
    let totalCount = 0;

    const preferencesCount = selectedPreferences.filter(preference =>
      product.preferences.includes(preference)
    ).length;

    const featuresCount = selectedFeatures.filter(feature =>
      product.features.includes(feature)
    ).length;

    totalCount = preferencesCount + featuresCount;

    return {
      ...product,
      totalCount
    };
  });

  // Leva em consideração apenas produtos que tenham pelo menos uma correspondência
  const matchingProducts = productsWithScores.filter(product => product.totalCount > 0);

  if (matchingProducts.length === 0) {
    return [];
  }

  // Já que temos um contador para a quantidade de correspondências para features e preferências
  // pode-se ordernar os produtos do mais pontuado para o último
  const sortedProducts = matchingProducts.sort((a, b) => {
    if (a.totalCount !== b.totalCount) {
      return b.totalCount - a.totalCount;
    }
    // Se empatar, então pegamos o último id
    return b.id - a.id;
  });

  if (selectedRecommendationType === 'SingleProduct') {
    return [sortedProducts[0]];
  } else if (selectedRecommendationType === 'MultipleProducts') {
    return sortedProducts;
  }

  return sortedProducts;
};

const recommendationService = { getRecommendations };

export default recommendationService;
