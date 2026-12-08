import React, { useEffect, useState } from 'react'
import axios from 'axios';

const MyComp = () => {
    const [data, setData] = useState();
    const [error, setError] = useState();

    useEffect(() =>{
        const fetchData = async () =>{
            try{
                const response = await axios.get('https://dummyjson.com/posts/1');
                setData(response.data);
            }
            catch(err){
                setError(err.message);
            }
        };
        fetchData();
    },[])
  
    if(error){
        return <p>Error: {error}</p>
    }
    if(!data){
        return <p>Loading...</p>
    }

    return(
        <div>
            {JSON.stringify(data)}
        </div>
    )
}

export default MyComp