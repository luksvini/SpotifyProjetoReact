import React from "react";
import { Link } from "react-router-dom";

const NotFound = ({ text }) => (
  <div className="data-status">
    <p>{text}</p>
    <Link to="/">Voltar para o início</Link>
  </div>
);

export default NotFound;
