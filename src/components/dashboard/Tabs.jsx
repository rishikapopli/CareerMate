import './Tabs.css';

export default function Tabs({ tabs, activeTab, onTabClick }) {
  return (
    <div className="tabs">
      {tabs.map((tab) => {
        const id = tab.id || tab;
        const label = tab.label || tab;
        return (
          <button
            key={id}
            className={`tabs__tab ${activeTab === id ? 'active' : ''}`}
            onClick={() => onTabClick(id)}
          >
            <span className="tabs__text">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
