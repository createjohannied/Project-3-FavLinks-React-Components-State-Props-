import Table from "./Table"
import Form from "./Form"

import {useState} from 'react'

function LinkContainer (){

    const [favLinks,setFavLinks] = useState([])

    const handleRemove = (index) => {

    }
    const handleSumbit = (favLink) => {

       setFavLinks([...favLinks,favLink])


    }

    return (
        <div>
            <h1>My Favorite Links</h1>
            <p>Add a new link with a name and URL to the table! </p>
        
                        <Table data={favLinks} />


            <h1>Add New</h1>
            <Form submitNewLink={handleSumbit} />


        </div>
    )
}

export default LinkContainer