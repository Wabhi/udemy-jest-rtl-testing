import React, { useEffect, useState } from "react";

const FakeFetchColors = () => {
  return Promise.resolve(["red", "green", "blue"]);
};

const LoadableColorList = () => {
  const [colors, setColors] = useState([]);

  useEffect(() => {
    FakeFetchColors().then((c) => setColors(c));
  }, []);

  const renderColors = colors.map((color) => {
    return <li key={color}>{color}</li>;
  });

  return <ul>{renderColors}</ul>;
};

export default LoadableColorList;