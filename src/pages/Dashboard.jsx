import Navbar from "../components/Navbar";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (

    <>

      <Navbar />

      <div className="dashboard">

        <div className="dashboard-card">

          <h1>Welcome</h1>

          <h2>{user?.name}</h2>

          <p>Email</p>

          <h3>{user?.email}</h3>

          <br />

          <h4>You have successfully logged in The Auth Dashboard </h4>

        </div>

      </div>

    </>

  );

}

export default Dashboard;