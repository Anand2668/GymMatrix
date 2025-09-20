// src/components/Loader.jsx
import React from "react";
import PropTypes from "prop-types";

const Loader = ({item = 'center'}) => {

return (
    <div className={`flex items-${item} justify-center min-h-screen bg-gray-900 opacity-90`}>
      <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
    </div>
  );
};

Loader.propTypes = {
  item: PropTypes.string,
};

export default Loader;
