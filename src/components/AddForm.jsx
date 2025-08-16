import { useState } from "react"
import {useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";
export default function AddForm() {
    const [task, setTask] = useState("");
    const dispatch = useDispatch();
    const submitHandler = (eve) => {
        eve.preventDefault();
        console.log(task);
        dispatch(addTodo(task));
        setTask(""); // Clear the input field after submission
    };
    return (
    <>
    <form onSubmit={submitHandler}>
        <input type="text" onChange={(e) => setTask(e.target.value)}></input>
        <button>Add Task</button>

        </form></>)
}