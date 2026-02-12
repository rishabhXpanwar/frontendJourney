import { useSelector } from "react-redux";
import Addform from "./Addform";

import { deleteTodo, markasDone } from "../features/todo/todoSlice";
import { useDispatch } from "react-redux";


export default function Todo () {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();
    const handledelete = (id) => {
        // dispatch(deleteTodo(id));
        dispatch(deleteTodo(id));

    }

    const handlemark = (id) => {
        // dispatch(markTodo(id));
        dispatch(markasDone(id));
    }



    return (
        <>
        <Addform />
        <h2>Todo List</h2>
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    {todo.task}
                <button onClick={() => handledelete(todo.id)}>Delete</button>

                {/* <button onClick={() => handlemark(todo.id)}>Mark As Done</button> */}
                </li>
            ))}
        </ul>
        </>
    )
};