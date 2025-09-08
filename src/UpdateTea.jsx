import { useLoaderData } from "react-router-dom";


const UpdateTea = () => {
    
    const loaderTea = useLoaderData()
    const {photo, name, quantity, _id} = loaderTea;

    const handaleUpdate = e =>{
        e.preventDefault()
        const form =e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const quantity = form.quantity.value;
        const users = {name,photo,quantity}
        console.log(users)
        fetch(`http://localhost:5000/teas/${_id}`,{
            method : 'PUT',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(users)
        })
        .then(res=>res.json())
        .then(data=>{
            console.log(data)
        })
    }



    
    return (
        <div className='p-24'>
            <div className='p-12 text-center space-y-4'>
                <h1 className="text-6xl">Update Coffee</h1>
            </div>
            <form onSubmit={handaleUpdate} >
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Name</label>
                        <input type="text" name='name' defaultValue={name} className="input w-full" placeholder="Coffee Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Quantity</label>
                        <input type="text" name='quantity' defaultValue={quantity} className="input w-full" placeholder="Quantity Name" />
                    </fieldset>
                </div>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border my-6 p-4">
                    <label className="label">Photo</label>
                    <input type="text" name='photo' defaultValue={photo} className="input w-full" placeholder="Photo URL" />
                </fieldset>

                <input type="submit" className='btn w-full' value="Update Coffee" />
            </form>
        </div>
    );
};

export default UpdateTea;