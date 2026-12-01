export interface User{
    id:number
    name:string
    email:string
}

interface ApiStructure{
    user:User
    loading:boolean
}

function Users({user,loading}:ApiStructure) {
    if(loading){
        return <p className="text-center">Loading....</p>
    }
    return (
        <div>
            <h2> {user.name} </h2>
            <p> {user.email} </p>
        </div>
    )
}

export default Users