import React, { useState } from "react";
export default function BMI() {
    const [height, setHeight] = useState<number>(0);
    const [weight, setWeight] = useState<number>(0);
    function handleChangeHeight(event) {
        setHeight(Number(event.target.value));
        console.log(Number(event.target.value));
    }
    function handleChangeW(event) {
        setWeight(Number(event.target.value));
        console.log(Number(event.target.value));
    }
    function handlecalculate(event){
        alert("the result is:"+(weight/(height^2)));
    }

    return (<>


        <form onSubmit={handlecalculate}>
            <label>Height:</label><br />
            <input onChange={handleChangeHeight} id="heightInput" name="fname" value={height} /><br />
            <label>Weight:</label><br />
            <input onChange={handleChangeW} id="weightInput" name="fname" value={weight} /><br />
            <button style={{
                backgroundColor: "blue",
                color: "white",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
            }} type="submit">Calculate</button>
            {/* <label >Weight:</label><br />
            <input onChange={handleChangeWeight} id="weightInput"
            <input id="lname" name="lname" /> */}
        </form>
    </>)
}
