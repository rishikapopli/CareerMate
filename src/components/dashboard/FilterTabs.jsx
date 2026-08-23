import './FilterTabs.css';

export default function FilterTabs({ tabs, activeTab, onTabClick, showAll = true }) {
  return (
    <div className="filter-tabs">
      {showAll && (
        <button
          className={`filter-tabs__btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => onTabClick('all')}
        >
          All
        </button>
      )}
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`filter-tabs__btn ${activeTab === tab ? 'active' : ''}`}
          onClick={() => onTabClick(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
