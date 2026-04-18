import React, { useEffect } from 'react';
import "./button.css";
import { Link } from 'react-router-dom';

const Button = (props) => {



  return (
    <Link
      to={`/todos/${props.Todoname}`}
      id="revibtns"
      style={{ gap: "10px" }}
    >
      <span className="mera">
        <img
          src={props.url}
          alt=""
          style={{ height: "30px", cursor: "pointer", width: "30px" }}
        />
        {props.Todoname}
      </span>
    </Link>
  );
};

export default Button;
