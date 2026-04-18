import React from 'react';
import "./leftside.css"
import Button from './button.jsx';
import writingIcon from "./assets/writing-svgrepo-com.svg"
import brainIcon from "./assets/brain-illustration-12-svgrepo-com.svg"
import growthIcon from "./assets/growth-svgrepo-com.svg"

import moneyIcon from "./assets/money-receive-svgrepo-com.svg"
import computerIcon from "./assets/computer-svgrepo-com.svg"
const leftside = () => {
  return (
    <div className='left' >
             <Button Todoname="Day1"  url={growthIcon} />
            <Button Todoname="Day3"  url={writingIcon} />
            <Button Todoname="Day5"  url={brainIcon} />
            <Button Todoname="Day7"  url={moneyIcon} />
            <Button Todoname="Day10"  url={computerIcon} />
    </div>
  );
}

export default leftside;
