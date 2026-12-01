
import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'
import UserProfile from './components/UserProfile'
import type { User } from './components/Users'
import Users from './components/Users'
import ProductSlider from './components/ProductSlider'

function App() {

  const [user,setUser] = useState<User | null>(null)
  const [loading,setLoading] = useState(true)

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users/1").then(
      res=>res.json().then((data:User)=>setUser(data))).finally(()=>setLoading(false))
  },[])

  if(loading) return <p> Loading...</p>
  if(!user) return <p>User Not found</p>
  return (
    <div className='container my-5'>
      <ProductSlider/>
     <h1>React with Typescript</h1>
     <Users user={user} loading={false} />
     <Card title="User Details" >
        <p>Name : Max Miller</p>
        <p>Email : max@gmail.com</p>
     </Card>
     <UserProfile name="Max Miller" age={23} email="max@gmail.com" />
    </div>
  )
}

export default App
