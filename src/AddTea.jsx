

const AddTea = () => {
  
    const handaleAddTea = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const chef = form.chef.value;
    const supplier = form.supplier.value;
    const taste = form.taste.value;
    const category = form.category.value;
    const details = form.details.value;
    const photo = form.photo.value;
    const quantity = form.quantity.value

    const newTea = { name, chef, supplier, taste, category, details, photo ,quantity};

    console.log(newTea); 
    fetch('http://localhost:5000/teas',{
        method:'POST',
        headers:{
            'content-type': 'application/json'
        },
        body:JSON.stringify(newTea)
    })
   .then(res=>res.json())
    .then(data=>{
        console.log(data)
    })
  };

  return (
    <div className="bg-[#f4f3f0] max-w-4xl mx-auto p-4">
      <h1 className="font-bold text-2xl mb-4">Add New Tea</h1>
      <p className="text-xl mb-6">
        It is a long established fact that a reader will be distracted by the
        readable content of a page when looking at its layout.
      </p>


      <form onSubmit={handaleAddTea}>
        <div className="mt-10 grid grid-cols-2 gap-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-left">Name</legend>
            <input type="text" name="name" className="input" placeholder="Type here" />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-left">Chef</legend>
            <input type="text" name="chef" className="input" placeholder="Type here" />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-left">Supplier</legend>
            <input type="text" name="supplier" className="input" placeholder="Type here" />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-left">Taste</legend>
            <input type="text" name="taste" className="input" placeholder="Type here" />
          </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Quantity</label>
                        <input type="text" name='quantity' className="input w-full" placeholder="Quantity Name" />
                    </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-left">Category</legend>
            <input type="text" name="category" className="input" placeholder="Type here" />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-left">Details</legend>
            <input type="text" name="details" className="input" placeholder="Type here" />
          </fieldset>
        </div>

        <fieldset className="fieldset mt-4">
          <legend className="fieldset-legend text-left">Photo URL</legend>
          <input type="text" name="photo" className="input w-full" placeholder="Enter photo URL" />
        </fieldset>

        <input
          type="submit"
          className="btn w-full bg-[#d2b48c] mt-4"
          value="Add Tea"
        />
      </form>
  
    </div>
  );
};

export default AddTea;
