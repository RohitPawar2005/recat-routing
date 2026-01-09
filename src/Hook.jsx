import React from 'react'
import { useState } from 'react'

const Hook = () => {

    let [count, setcount,] = useState(0)
    let Inc = () => {
        setcount(count + 1)
    }
    let Dec = () => {
        if (count > 0) {
            setcount(count - 1);
        }
    }
    let Res = () => {
        setcount(0);
    }
    console.log(count)
    return (
        <>
            <h1>{count}</h1>

            <div className="text-2xl text-center flex">

                <button onClick={Inc} className='border-2 bg-fuchsia-600 text-2xl text-center gap-4'> Incriment</button> <br />
                <button onClick={Dec} className=' border-2 bg-fuchsia-600 text-2xl text-center gap-4'> decriment</button><br />
                <button onClick={Res} className=' border-2 bg-fuchsia-600 text-2xl text-center gap-4'> rescet</button><br />
            </div>
        </>
    )
}

export default Hook