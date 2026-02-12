import { useState } from "react";
import CommentsForm from "./CommentsForm.jsx";

// ye component comments ko display krne k liye hai
//all comments 
export default function Comment(){
    let [comment, setcomment] = useState([
        {
        username : "",
        remarks : "",
        rating : 5
    }
    ]);

    let addnewComment = (comment) => {
        setcomment((currcomment)=> [...currcomment , comment]);
    }
    return(
        <>
        <h3> All Comments </h3>
        {comment.map((comment , idx) => (
            <div key={idx}>
            <span>{comment.remarks}</span>
            <span>(rating = {comment.rating})</span>
            <h4>--{comment.username}</h4>
        </div>
        ))}

        <hr></hr>
        <CommentsForm addnewComment={addnewComment} />

        
        </>
    )
}