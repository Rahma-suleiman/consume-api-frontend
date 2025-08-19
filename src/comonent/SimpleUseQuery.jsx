import axios from 'axios';
import React from 'react';
import { useQuery } from 'react-query';

export const SimpleUseQuery = () => {


    const fetchData = async () => {
        // const res = await axios.get(`https://jsonplaceholder.typicode.com/posts?_limit=10`) 
        const res = await axios.get(`https://jsonplaceholder.typicode.com/posts`)
        return res.data.slice(0, 10)
    }
    const { data: dataFetched, isLoading: isLoadingData, isError: isErrorData } =
        useQuery('dataFetched', fetchData)

    return (
        <div>
            <p>Table data using Use Query</p>
            {isLoadingData ? (
                <p>Loading...</p>
            ) : isErrorData ? (
                <p>Error Loading Data</p>
            ) : (

                dataFetched?.map(data => {
                    return (
                        <div>
                            <h2 key={data.title}>{data.title}</h2>
                            <p key={data.body}>{data.body}</p>
                        </div>

                    )
                })

            )}
        </div>
    );
}


