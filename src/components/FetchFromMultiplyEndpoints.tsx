import { useQueries } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react"

const fetchTodos = async() => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/todos");

    return response.data
}

const fetchPosts = async() => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");

    return response.data
}



const FetchFromMultiplyEndpoints = () => {
    const [currentTodoId, setCurrentTodoId] = useState(1);
    const [currentPostId, setCurrentPostId] = useState(1);

    const handleNextTodoClick = () => {
        setCurrentTodoId((prevId) => Math.min(prevId + 1, todosData.length))
    }

    const handleNextPostClick = () => {
        setCurrentPostId((prevId) => Math.min(prevId + 1, postsData.length))
    }


    const results = useQueries({
        queries: [
            { queryKey: ['todo'], queryFn: fetchTodos},
            { queryKey: ['posts'], queryFn: fetchPosts}
        ]
    })

    const [todosQuery, postsQuery] = results;

    if(todosQuery.isLoading || postsQuery.isLoading) return <h1>Loading...</h1>

    if(todosQuery.error || postsQuery.error) return <div>An error occured: {" "} {todosQuery.error?.message || postsQuery.error?.message}</div>

    const todosData = todosQuery.data;
    const postsData = postsQuery.data;

  return (
    <div>
        <h1>Todos</h1>
        <pre>{JSON.stringify(todosData.find((todo: any) => todo.id === currentTodoId), null, 2)}</pre>
        
        <button className="bg-green-500 text-white" onClick={handleNextTodoClick}>Next Todo</button>

        <br />
        <hr />


        <h1>Posts</h1>
        <pre>{JSON.stringify(postsData.find((post: any) => post.id === currentPostId), null, 2)}</pre>

        <button className="bg-green-500 text-white" onClick={handleNextPostClick}>Next Todo</button>
    </div>
  )
}

export default FetchFromMultiplyEndpoints