import React from "react";
import JoinBox from "./homepage.Join.Box";

function HomeBody() {

    return(
        <div className="p-5  bg-blue-950 text-white rounded-md w-1/2  flex flex-col justify-center gap-3 mr-4">
            <JoinBox />
            <JoinBox />
            <JoinBox />
            <JoinBox />
        </div>
    )
}

export default HomeBody;