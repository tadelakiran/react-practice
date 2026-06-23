import React, {useState} from "react";


function Toggle(){
    const [visible , setVisible] = useState(false);

    const handleVisible=()=>{
        setVisible(!visible)
    }
    return(
        <div className="flex flex-col items-center justify-center min-h-screen bg-grey-100">
            <button
            className="px-10 py-6 bg-blue-400 rounded-xl hover:bg-blue-700 transition text-white font-bold"
            onClick={handleVisible}
            >{visible ? "Hide" : "Show"}</button>

            {visible && (
                <p className="mt-4 text-lg text-gray-700" >This Text is visible upon the above button action!</p>
            )}
        </div>
    )
};

export default Toggle;