

type props = {
  mode: 'search' | 'filter';
  handleModeChange: (newMode: 'search' | 'filter') => void;
};

const ViewSearchModeSelector = ({ mode, handleModeChange }: props) => {
  return (
    <div className="flex items-center gap-2">
      <button
        className={`px-4 py-2 rounded-md ${mode === 'search' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        onClick={() => handleModeChange('search')}
      >
        🎬 by Title
      </button>
      <button
        className={`px-4 py-2 rounded-md ${mode === 'filter' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        onClick={() => handleModeChange('filter')}
      >
        🎭 by Genre
      </button>
    </div>
  );
};

export default ViewSearchModeSelector;
