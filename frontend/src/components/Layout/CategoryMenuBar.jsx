import { CATEGORIES } from '../../constants/categories.js';
import useSession from '../../hooks/useSession.js';

const CategoryMenuBar = () => {
  const { selectedCategory, trackCategoryClick } = useSession();

  return (
    <div className="flex justify-center px-4 py-2 bg-gray-50 border-b border-gray-200 shrink-0">
      <nav className="flex items-center gap-1 bg-white rounded-full shadow px-2 py-1.5 max-w-full overflow-x-auto">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category.key;
          return (
            <button
              key={category.key}
              type="button"
              onClick={() => trackCategoryClick(category.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                active ? 'bg-red-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span aria-hidden="true">{category.emoji}</span>
              {category.label}
            </button>
          );
        })}
        <span className="mx-2 h-5 w-px bg-gray-200" aria-hidden="true" />
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="px-3 py-1.5 text-sm text-gray-500 whitespace-nowrap hover:text-gray-700"
          title="Coming soon"
        >
          My Trips
        </a>
      </nav>
    </div>
  );
};

export default CategoryMenuBar;
