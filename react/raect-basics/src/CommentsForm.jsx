import { useState } from "react"


export default function CommentsForm({addnewComment}){
    let [formData, setformData] = useState({
        username : "",
        remarks : "",
        rating : 5
    })

    let handleInputChange = (event) => {
        setformData((currData) => {
            return{...currData , [event.target.name] : event.target.value}
        });
    };

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log("Form Submitted" , formData);
        addnewComment(formData);
        setformData({
            username : "",
            remarks : "",
            rating : 5
        })
    };

    return (
        <>
        <div>
            <h2>Give a Comment!</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username" >Username</label>
                {/* bhai label ke liye hum input me id use krte hai 
                name tho hum isliye use kr rhe ke event.target.name se fiels pta kr ske jisme change ho rha */}
                <input placeholder="username" type="text" name="username" value={formData.username} onChange={handleInputChange}/>
                <br></br>
                <br></br>
                <label htmlFor="remarks" >Remarks</label>
                <textarea placeholder="add remarks" name="remarks" value={formData.remarks} onChange={handleInputChange}>Remarks</textarea>

                <br></br>
                <br></br>
                <label htmlFor="rating" >Rating</label>
                <input placeholder="Rating" type="number" name="rating" min={1} max={5} value={formData.rating} onChange={handleInputChange}/>

                <br></br>
                <br></br>
                <button>Submit</button>
            </form>
        </div>
        </>
    )
}