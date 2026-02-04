const CountrySelector = ({ countries, selected, onChange }) => {
    return (
        <select value={selected} onChange={e => onChange(e.target.value)}>
            {countries.map(c => (
                <option key={c} value={c}>{c}</option>
            ))}
        </select>
    );
};

export default CountrySelector;
