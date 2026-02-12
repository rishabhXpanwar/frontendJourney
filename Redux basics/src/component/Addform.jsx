import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function Addform () {
    const dispatch = useDispatch();
    const [task, setTask] = useState("");
    const submithandler = (e) => {
        e.preventDefault();
        dispatch(addTodo(task));
    }

    return (
        <>
        <form onSubmit={submithandler}>
        <input type="text" placeholder='Enter task' onChange={(e) => setTask(e.target.value)} />
        <button>Add todo</button>
        </form>
        </>
        )
}