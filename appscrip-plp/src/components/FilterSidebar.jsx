const FilterItem = ({ title, options }) => (
  <div className="border-b border-gray-200 py-6">
    <button className="w-full flex justify-between items-center group">
      <span className="font-bold text-sm uppercase">{title}</span>
      <span className="text-xs">▼</span>
    </button>
    <p className="text-sm mt-2">All</p>
    {/* Option checkboxes would go here */}
  </div>
);

const FilterSidebar = () => {
  return (
    <aside className="w-64 flex-shrink-0">
      <div className="flex items-center gap-2 mb-4">
        <input type="checkbox" id="customizable" className="w-4 h-4" />
        <label htmlFor="customizable" className="text-sm font-bold uppercase">Customizable</label>
      </div>
      
      <FilterItem title="Ideal For" />
      <FilterItem title="Occasion" />
      <FilterItem title="Work" />
      <FilterItem title="Fabric" />
      <FilterItem title="Segment" />
      <FilterItem title="Suitable For" />
      <FilterItem title="Raw Materials" />
      <FilterItem title="Pattern" />
    </aside>
  );
};

export default FilterSidebar;