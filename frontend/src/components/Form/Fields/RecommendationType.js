import { SelectCard } from '../../cards/select-card';
import Checkbox from '../../shared/Checkbox';

function RecommendationType({ onRecommendationTypeChange }) {
  return (
    <section className="mb-4">
      <h2 className="text-lg font-bold mb-2">Tipo de Recomendação:</h2>

      <ul className="flex flex-col gap-2">
        <SelectCard>
          <div className='flex items-center'>
            <Checkbox
              type="radio"
              name="recommendationType"
              value="SingleProduct"
              onChange={() => onRecommendationTypeChange('SingleProduct')}
              className="mr-2"
            />
            <label htmlFor="SingleProduct" className="mr-4">Produto Único</label>
          </div>
          <p className='text-xs ml-7'>Recomendação de um único produto com base nas preferências do usuário.</p>
        </SelectCard>

        <SelectCard>
          <div className='flex items-center'>
            <Checkbox
              type="radio"
              name="recommendationType"
              value="MultipleProducts"
              onChange={() => onRecommendationTypeChange('MultipleProducts')}
              className="mr-2"
            />
            <label htmlFor="MultipleProducts">Múltiplos Produtos</label>
          </div>
          <p className='text-xs ml-7'>Recomendação de múltiplos produtos com base nas preferências do usuário.</p>
        </SelectCard>
      </ul>
    </section>
  );
}

export default RecommendationType;
