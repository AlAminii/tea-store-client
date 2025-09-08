import { Link } from "react-router-dom";


const TeaCard = ({tea,teas, setTea}) => {
    const {photo, name, quantity, _id} = tea
    console.log(tea)
    
    const handleDelete  =(_id)=>{
        fetch(`http://localhost:5000/teas/${_id}`,{
            method:'DELETE'
        })
        .then(res=>res.json())
        .then(data=>{
            console.log(data)
            const reamining = teas.filter(te=> te._id !==_id)
            setTea(reamining)
            
        })
    }
    
    return (
        <div className="card card-side bg-base-100 shadow-sm border-2">
            <figure>
                <img
                    src={photo}
                    alt="Movie" />
            </figure>
            <div className="flex mt-8 w-full justify-around">
                <div>
                    <h2 className="">{name}</h2>
                 
                    <p>Quantity: {quantity}</p>
                    <p>{_id}</p>
                </div>
                <div className="card-actions justify-end">
                    <div className="join join-vertical space-y-2">
                        <Link >
                            <button className="btn join-item">View</button>
                        </Link>
                        <Link to={`/updattea/${_id}`}>
                            <button className="btn join-item">Edit</button>
                        </Link>
                        <button onClick={() => handleDelete(_id)} className="btn join-item">X</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeaCard;