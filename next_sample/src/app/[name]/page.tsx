
export default async function DynamicName({params}:{params:Promise<{name:string;}>}){
    const {name}=await params;
    return(
        <>
            <p>dynamic rendering with name: {name}</p>
        </>
    )
}