import React, { useState } from 'react';

const Color = () => {
    const [color, setColor] = useState('white')
    return (
        <div>
            <div style={{
                width: '200px',
                height: '200px',
                border: '2px solid black',
                background: color,
                color: color === 'black' && 'white'
            }}>{color}

            </div>
            <button onClick={() => setColor(color => color = 'red')}>RED</button>
            <button onClick={() => setColor(color => color = 'blue')}>blue</button>
            <button onClick={() => setColor(color => color = 'green')}>green</button>
            <button onClick={() => setColor(color => color = 'orange')}>orange</button>
            <button onClick={() => setColor(color => color = 'black')}>black</button>
        </div>
    );
};

export default Color;