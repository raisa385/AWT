"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Post } from "../page"
import axios from "axios"
import styles from "csr.module.css"

export default function SinglePost(){
    const params=useParams<{id:string}>()
    const [post, setPosts] = useState<Post|null>(null)

    useEffect(()=>{
        async function getPost(){
            if(!params.id) return
            const response = await axios.get<Post>(`https://jsonplaceholder.typicode.com{params.id}`)
            setPosts(response.data)
        }
        getPost()
    },[params.id])

    return(
        <div className={styles.container}>
            {post?(
                <div className={styles.card}>
                    <p>UserId: {post.userId}</p>
                    <p>Id: {post.id}</p>
                    <p>Title: {post.title}</p>
                    <p>Body: {post.body}</p>
                </div>
            ):(
                <p>Post not Found</p>
            )}
        </div>
    )
}