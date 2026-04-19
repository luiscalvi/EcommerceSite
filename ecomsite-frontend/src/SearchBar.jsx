import React from 'react';

function SearchBar({ inputText, setInputText }) {

    const handleChange = (e) => {
        setInputText(e.target.value);
    };

    return (
        <div className="mb-3 shadow-sm">
            <input
                type="text"
                className="form-control"
                placeholder="Search.."
                value={inputText}
                onChange={handleChange}/>
        </div>
    );
}

export default SearchBar;