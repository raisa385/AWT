import { useEffect, useState } from "react"
import Card from "./Card"
import axios from "axios";
import MyButton from "./MyButton";
import LoginPage from "./LoginPage";
import AdminPage from "./AdminPage";



export type cardObj = {
    name:string,
    designation:string,
    organisation:string
}

const card1: cardObj = {
    name: "John Doe",
    designation: "CEO",
    organisation: "Onukrom"
}
const card2: cardObj = {
    name: "Jane Doe",
    designation: "MANAGER",
    organisation: "Onukrom"
}
const card3: cardObj = {
    name: "Jack Doe",
    designation: "LEAD DEVELOPER",
    organisation: "Onukrom"
}

const cardArr: cardObj[]=[card1,card2, card3]

type postType = {
    userId: number,
    id: number,
    title: string,
    body: string
}
export default function Home(){
    let [posts, setPosts] = useState<postType[]>([])
     useEffect(() => {console.log("page mount ")}, [])

     useEffect(() => {

        async function callApi() {
            const response = await axios.get<postType[]>("https://jsonplaceholder.typicode.com/posts");
            setPosts(response.data);

        }

        callApi();

    })
    let isAdmin=false;
    return(
        <div>
            <p>hellow</p>
            <Card obj={card1}></Card>
            <Card obj={card2}></Card>
            <Card obj={card3}></Card>
            <br></br>
            <MyButton></MyButton>

            {(isAdmin) ? (<AdminPage></AdminPage>) : (<LoginPage></LoginPage>)}

            <p> posts:</p>
            {
                posts.map((p, index) => (
                    <div className="myPost" key={index}>
                        <p> user Id: {p.userId}</p>
                        <p> Id: {p.id}</p>
                        <p> body: {p.body}</p>
                        <p> title: {p.title}</p>
                    </div>
                ))
            }     
        </div>
    );
}

