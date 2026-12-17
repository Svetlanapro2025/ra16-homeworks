import './Toolbar.css';

export function Toolbar({ filters, onSelectFilter, selected }) {
    return (
        <div className="toolbar">
            {filters.map(filter => (
                <button 
                    key={filter}
                    onClick={() => onSelectFilter(filter)}
                    className={filter === selected ? "buttonActive" : "buttonInactive"}
                >
                    {filter}    
                </button>
            ))}
        </div>
    )
}
