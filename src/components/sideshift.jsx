import React from 'react';
import "./sideshift.css"
const sideshift = () => {
  return (
    <div className='sideshift' >
      <div id='tomoake' className="todomaker">
        <div className='addtodo'>
Add a Todo :
        </div>
        <div className="maker">
<input id='inhere' type="text" />
<button  id='saveme' >Save</button>
        </div>
      </div>
    </div>
  );
}

export default sideshift;
