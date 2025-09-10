import React ,{useEffect, useState} from 'react'
import { deleteCandidate, listCandidates } from '../services/CandidateService'
import { useNavigate } from 'react-router-dom'

const ListCandidateComponent = () => {

    const [candidates, setCandidates] = useState([])

    const navigator=useNavigate();
    
    
    useEffect(()=>{
        getAllCandidates();
    },[])

        function getAllCandidates(){
            listCandidates().then((response) =>{
            setCandidates(response.data);
        }).catch(error => {
            console.error(error);
        })

        }
    //    const CandidateData=[
// {
//     "id" : 1,
//     "name":"nazma",
//     "email":"nazma11@gmail.com",
//     "phone_number":"8125774275",
//     "current_status":"intervewing",
//     "resume_link":"http:/resume/nazma.pdf"
//    },
//    {
//     "id" : 2,
//     "name":"reshma",
//     "email":"reshma11@gmail.com",
//     "phone_number":"9949884752",
//     "current_status":"intervewing",
//     "resume_link":"http:/resume/reshma.pdf"
//    }
//    ,
//    {
//     "id" : 3,
//     "name":"zubeda",
//     "email":"zubeda21@gmail.com",
//     "phone_number":"8649884752",
//     "current_status":"intervewing",
//     "resume_link":"http:/resume/zubeda.pdf"
//    }
//    ]

function addNewCandidate(){
    navigator('/add-candidate')
}

function updateCandidate(id){
    navigator(`/edit-candidate/${id}`)
}

function removeCandidate(id){
    console.log(id);

    deleteCandidate(id).then((response)=>{
        getAllCandidates();
    }).catch(error => {
        console.error(error);
    })
}
    return (
    <div className='container'>

        <h2 className='text-center'>Candidates Details</h2>
            <button className='btn btn-primary' onClick={addNewCandidate}>Add Candidate</button>
        <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone_number</th>
                    <th>Current_Status</th>
                    <th>resume_link</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {
                    candidates.map(candidate =>
                        <tr key={candidate.id}>
                            <td>{candidate.id}</td>
                            <td>{candidate.name}</td>
                            <td>{candidate.email}</td>
                            <td>{candidate.phone_number}</td>
                            <td>{candidate.current_status}</td>
                            <td>{candidate.resume_link}</td>
                            <td>
                                <button className='btn btn-info' onClick={()=> updateCandidate(candidate.id)}>Update</button>
                                
                                <button className='btn btn-danger' onClick={()=> removeCandidate(candidate.id)}
                                    style={{marginLeft: '10px'}}
                                    >Delete</button>
                            </td>
                        </tr>
                    )
                }
                <tr>

                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default ListCandidateComponent