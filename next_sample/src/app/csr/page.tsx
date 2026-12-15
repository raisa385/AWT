"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import styles from "./csr.module.css"

export type Post = {
    userId: number
    id: number
    title: string
    body: string
}

export default function CSR() {
    const [posts, setPosts] = useState<Post[]>([])
    //let [count, setCounts]=useState<number>(0)

    // function updateCount(){
    //     setCounts(++count)
    // }

    async function loadData() {
        const response = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts")
        setPosts(response.data)
    }

    // useEffect(()=>{
    //     if (count>0){ console.log(`count : ${count}`)}
    // },[count])
    
    // return(
    //     <>
    //     <div>
    //         <button onClick={updateCount}>Count: {count}</button>
    //     </div>
    //     </>
    // )

    useEffect(() => {
        if (posts.length > 0) {
            console.log("Post Data Loaded")
        }
    }, [posts])

    return (
        <div className={styles.container}>
            <button className={styles.button} onClick={loadData}>click me to load data</button>

            {posts.length > 0 ? (
                posts.map((p) => (
                    <div key={p.id} className={styles.card}>
                        <p>UserId: {p.userId}</p>
                        <p>Id: {p.id}</p>
                        <p>Title: {p.title}</p>
                        <p>Body: {p.body}</p>
                    </div>
                ))
            ) : (
                <p>No data to show</p>
            )}
        </div>
    )
}