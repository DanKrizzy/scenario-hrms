import React from "react";
import Button from "../components/Button";
import { Link } from "react-router-dom";

const Notfound = () => {
  return (
    <div className="w-full h-[100vh] flex justify-center items-center">
      <div className="w-full md:max-w-[300px] flex flex-col items-center gap-6">
        <h2 className="text-center text-back text-[60px] cursor-pointer">
          404 Page Notfound
        </h2>
        <p className="text-[20px] text-center">
          You visited a page that doesn't exist
        </p>
        <Link to='/login'>
            <Button>Go Login</Button>
        </Link>
      </div>
    </div>
  );
};

export default Notfound;
