import { useState, useEffect } from 'react';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Button from 'react-bootstrap/Button';

const FoodCategoryFilter = ({ categories, onFilterChange }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    onFilterChange(activeCategory);
  }, [activeCategory, onFilterChange]);

  return (
    <div className="mb-4">
      <h5 className="mb-3">Filter by Category</h5>
      <ButtonGroup>
        <Button
          variant={activeCategory === 'all' ? 'primary' : 'outline-primary'}
          onClick={() => setActiveCategory('all')}
        >
          All Items
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'primary' : 'outline-primary'}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
};

export default FoodCategoryFilter;