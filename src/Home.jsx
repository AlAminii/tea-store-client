import { useLoaderData } from "react-router-dom";
import TeaCard from "./TeaCard";
import { useState } from "react";
import Header from "./Header";

const Home = () => {
    const loaderTea = useLoaderData()
    const [teas, setTea] = useState(loaderTea)
    console.log(teas)
    console.log(loaderTea)
    return (
        <div>
            
            <h1>Coffe Home : {loaderTea.length}</h1>
           <div className="grid grid-cols-2 gap-4">
             {
                teas.map(tea=><TeaCard tea={tea} teas={teas} setTea={setTea} key={tea._id}></TeaCard>)
            }
           </div>
        </div>
    );
};

export default Home;