import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
    todos: [{id: "abc",task:"demo-task", isDone:false}],
};

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: { //state,action
        addTodo: (state, action) => {
            const newTodo = {
                id: nanoid(),
                task:action.payload,
                isDone:false
            };
            state.todos.push(newTodo);//direct mutation
        },
        deleteTodo:(state,action) =>{
            //action.playload
           state.todo = state.todos.filter((todo) => todo.id != action.playload)
        },
        marksAsDone:(store,action) => {
            state.todos=state.todos.map((todo) => {
                if(todo.id ===action.playload){
                    todo.isDone = true;
                }
            });
        },

    },
});
export const { addTodo, deleteTodo, marksAsDone } = todoSlice.actions;
export default todoSlice.reducer;

