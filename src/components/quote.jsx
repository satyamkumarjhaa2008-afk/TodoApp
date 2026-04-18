import React from 'react';
import "./quote.css"
const quote = (props) => {
  return (
    <div className='quotebox'>
      <div className="quote">
{props.quote}
      </div>
      <div id='pers' className="person">
~{props.person}
      </div>
    </div>
  );
}

export default quote;
