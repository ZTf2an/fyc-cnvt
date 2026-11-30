import { useContext } from "react";
import CardGestion from "../CardGestion";
import { RegistroContext } from "../../Context";
import './MosaicoGestion.css'

function MosaicoGestion () {
    const {searchedData , editRow , setNewToast , token} = useContext(RegistroContext);

    return(
        <>
        <div className="cuadricula">
            {searchedData.length ? searchedData.map(
                card => (card.aceptado && card.active) && <CardGestion key={card.id} info={card} editRow={editRow} setNewToast={setNewToast} token={token}/>
            ) :
            "Ningun dato coincide con la busqueda"
            }
        </div>
        </>
    )
}
export default MosaicoGestion