export default function FiltrePiquant({burger,seuil}){

    const retenus= burger.filter({burger})=>burger.niveau >=seuil)
    if (retenus.lenght===0)
        return<p>Aucnun burger ne correspond</p>

    return(
        <ul>
            {
                retenus.map({burger}) => {
                    return <li key={burger.nom}>
                 {burger.nom}
                </li>
                }
            })
        </ul>
    )


}