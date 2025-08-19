import { Table } from 'antd';
import axios from 'axios';
import React, { useState } from 'react';
import { useQuery } from 'react-query';

const TableUseQuery = () => {
    
    const fetchData = async () => {
        // const res = await axios.get(`https://jsonplaceholder.typicode.com/posts?_limit=10`) 
        const res = await axios.get(`https://jsonplaceholder.typicode.com/users`)
        // return res.data.slice(0, 5)
        return res.data
    }
    const { data: dataFetched, isLoading: isLoadingData, isError: isErrorData } =
        useQuery('dataFetched', fetchData)

    const colTable = [
       {
            title:"Id",
            dataIndex:'id',
            key:'id',
            render:(value,colRecord,index)=>index+1
        },{
            title:"Name",
            dataIndex:'name',
            key:'name',
        },{
            title:"Username",
            dataIndex:'username',
            key:'username',
        },{
            title:"Address",
            dataIndex:'address',
            key:'address',
        },{
            title:"Phone",
            dataIndex:'phone',
            key:'phone',
        }
    ]
    // POST code
    const [name,setName] = useState([]);
    const [username,setUsername] = useState([]);
    const [address,setAddress] = useState([]);
    const [phone,setPhone] = useState([]);

    const [formData,setFormData] = useState([]);

    const nameChange =(e)=>{
        setName(e.target.value);
    }
    const postData =async()=>{
        const res = await axios.post(`https://jsonplaceholder.typicode.com/users`,{
            name:name,
            username:username,
            address:address,
            phone:phone
        })
        // add data from a user to the dataset 
        setFormData([...formData,res.data]);

        console.log("data posted successfully", res.data)

        // clear each data field after posting 
        setName("")
        setUsername("")
        setAddress("")
        setPhone("")
    }
    return (
        <div>
            <p>Table data using Use Query</p>
            <form action="">
                <div>
                    <label>Name</label>
                    <input type="text" onChange={nameChange} value={name}/>
                </div>
                <div>
                    <label>UserName</label>
                    <input type="text" onChange={(e)=> setUsername(e.target.value)} value={username}/>
                </div>
                <div>
                    <label>Address</label>
                    <input type="text" onChange={(e)=>{setAddress(e.target.value)}} value={address}/>
                </div>
                <div>
                    <label>Phone</label>
                    <input type="text" onChange={(e)=>setPhone(e.target.value)} value={phone}/>
                </div>
            </form>
                {/* <div> */}
                    <button onClick={()=>postData()}> Submit</button>
                {/* </div> */}
                {isLoadingData?(
                    <p>Loading...</p>
                ):isErrorData?(
                    <p>Error loading data</p>
                ):(
                    
         <Table
            bordered
            columns={colTable}
            dataSource={dataFetched}
            scroll={{
                x:800
            }}
         />
                )}
        </div>
    );
}

export default TableUseQuery;
