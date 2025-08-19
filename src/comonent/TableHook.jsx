import axios from 'axios';
import { useEffect, useState } from 'react';
import { EditModal } from './EditModal';
// import React, { useEffect, useState } from 'react';

const TableHook = () => {
    // get request
    const [isLoading, setIsLoading] = useState(true);
    // this data variable will b used for ol crud operation to, get,post,delete and edit data
    const [data, setData] = useState([]);

    // post request
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    // const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");


    useEffect(() => {
        // axios.get(`https://jsonplaceholder.typicode.com/users`)
        //     .then(res=>{
        //         setData(res.data)
        //         setIsLoading(false)
        //     })
        // OR
        const fetchData = async () => {
            const res = await axios.get(`https://jsonplaceholder.typicode.com/users`);
            // setData(res.data.slice(0, 10)); // Fetch first 10 users
            setData(res.data); // Fetch first 10 users
            setIsLoading(false);
        };
        fetchData();
    }, []);

    if (isLoading) {
        return <p>Loading...</p>;
    }


// Add form data
    const postData = async () => {
        const res = await axios.post(`https://jsonplaceholder.typicode.com/users`, {
            name: name,
            username: username,
            // address: address,
            phone: phone
        });

        setData([...data, res.data]);

        console.log(res.data, "data sent");

        setName("");
        setUsername("");
        // setAddress("");
        setPhone("");
    };

    // delete users
    const handleDelete = async (id) => {
        const res = await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)

        setData(data.filter(user=> user.id!==id));
    }
    // const handleEdit = async (id) => {
    //     awa
    // }


    return (
        <div>
            <p>Table data using React Hooks</p>
            {/* {
                dataFetched?.map(data => (
                    <div>
                        <h2 key={data.title}>{data.title}</h2>
                        <p>{data.body}</p>
                    </div>
                ))
            } */}
            <form>
                <div>
                    <label>Name</label>
                    <input type="text" onChange={(e) => setName(e.target.value)} value={name} />
                </div>
                <div>
                    <label>UserName</label>
                    <input type="text" onChange={(e) => setUsername(e.target.value)} value={username} />
                </div>
                {/* <div>
                    <label>Address</label>
                    <input type="text" onChange={(e) => setAddress(e.target.value)} value={address} />
                </div> */}
                <div>
                    <label>Phone</label>
                    <input type="text" onChange={(e) => setPhone(e.target.value)} value={phone} />
                </div>
            </form>

            <button onClick={() => postData()}> Submit</button>

            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>UserName</th>
                        {/* <th>Address</th> */}
                        <th>Phone</th>
                        <th>Action</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {
                        data?.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.username}</td>
                                {/* Display the individual address fields */}
                                {/* <td>
                                    {data.address.street}, {data.address.suite}, {data.address.city}, {data.address.zipcode}
                                </td> */}
                                {/* <td>
                                    {item.address.city}
                                </td> */}
                                <td>{item.phone}</td>
                                <td>
                                    <button  onClick={()=>handleDelete(item.id)}>Delete</button>
                                    {/* <button  onClick={()=>handleEdit(item.id)}>Edit</button> */}
                                    <EditModal id={item.id} namee={item.name}/>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
};

export default TableHook;


