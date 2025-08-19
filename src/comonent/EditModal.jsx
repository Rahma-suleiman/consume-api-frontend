import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';

export const EditModal = ({ id, namee }) => {

    const [open, setOpen] = useState(false);

    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    // const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');

    const [data, setData] = useState([]);

    const handleOpen = () => {
        setOpen(true);
    }
    const handleClose = () => {
        setOpen(false);
    }
    // lets take the data for specific user 2 b edited using the id
    useEffect(() => {

        const fetchDataToEdit = async () => {
            try {
                const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
                setName(res.data.name)
                setUsername(res.data.username)
                // setAddress(res.data.address)
                setPhone(res.data.phone)

            } catch (error) {
                console.log("Error fetching data", error.message)
            }
        }
        fetchDataToEdit();
    }, [id]);
    // after getting the previous data,lets edit them
    const editData = async () => {
        try {
            const res = await axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, {
                name: name,
                username: username,
                // address: address,
                phone: phone
            })
            setData([...data, res.data])

            setName("");
            setUsername("");
            // setAddress("");
            setPhone("");
        } catch (error) {
            console.error("Fetch data error:", error.message);
        }
    }
    return (

        <div>
            <Button onClick={handleOpen} appearance="primary">
                Edit
            </Button>

            <Modal open={open} onClose={handleClose}>
                <Modal.Header>
                    <Modal.Title>Edit user {id} {namee}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Make Changes to user details.</p>
                    <form>
                        <div>
                            <label>Name</label>
                            <input type='text' onChange={(e) => setName(e.target.value)} value={name} />

                        </div>
                        <div>

                            <label>Username</label>
                            <input type='text' onChange={(e) => setUsername(e.target.value)} value={username} />
                        </div>
                        {/* <div>
                            <label>Address</label>
                            <input type='text' onChange={(e) => setAddress(e.target.value)} value={address} />
                        </div> */}
                        <div>

                            <label>Phone</label>
                            <input type='text' onChange={(e) => setOpen(e.target.value)} value={phone} />
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={() => {
                        handleClose();
                        editData();
                    }} appearance="primary">
                        Submit
                    </Button>
                    <Button onClick={() => handleClose()} appearance="subtle">
                        Cancel
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

