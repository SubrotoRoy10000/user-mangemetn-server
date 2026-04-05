import './App.css'
import Users from './Components/Users';

const userpromise = fetch('http://localhost:3000/users')
  .then(res => res.json());

function App() {

  return (
    <>
      <h2>User Management system</h2>
      <Users userpromise={userpromise}></Users>
    </>
  )
}

export default App;
