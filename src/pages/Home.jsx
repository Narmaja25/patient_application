import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from 'axios'

function Home() {
    let dispatch = useDispatch();
    let data=useSelector((state) => state.data);
    useEffect(()=>{
        async function getDoctorDetails(){
            let resp=await axios.get('https://api-bdti.onrender.com/doctors/');
            dispatch({type:"add",payload:resp.data})
        }
        getDoctorDetails()
    },[])
   return (
    <>
      <div className='container'>
        <div className='row'>
          {data && data.length > 0 ? (
            data.map((d) => (
              <div key={d.id} className="card col-12 col-sm-12 col-md-6 col-lg-4 col-xl-3 g-3 m-2" style={{ width: '18rem' }}>
                <div className="card-body">
                  <h5 className="card-title">Name : {d.name}</h5>
                  <p className="card-text">Salary : {d.salary}</p>
                  <p className="card-text">Gender : {d.gender}</p>
                  <p className="card-text">Age : {d.age}</p>
                  <p className="card-text">Specialization : {d.specialization}</p>
                </div>
              </div>
            ))
          ) : (
            <h1>No Doctor Details Found ...</h1>
          )}
        </div>
      </div>
    </>
  );
}

export default Home;