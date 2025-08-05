import React from "react";
import Child from "../Child/Child";

export default function Card(props) {
  return (
    <div className=" col-md-4 col-lg-3 p-3 me-2" style={{backgroundColor:props.color}}>
      <h2 style={{fontSize:props.fs , color:'white' ,fontWeight:'bold'}}>{props.title}</h2>
      <div className="card p-3">
        <div className="card-body">
          <h5 className="card-title">Card title</h5>
          <p className="card-text">
            Some quick example text to build on the card title and make up the
            bulk of the card's content
          </p>
          <a href="#" className="btn btn-primary">
            Go somewhere
          </a>
        </div>
      </div>
    </div>
  );
}
