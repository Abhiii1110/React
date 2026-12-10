function Mult(){
    let x = 17;
    let y = 7;
    let z = x*y;
    return(
        <>
            <h2>From Grandchild</h2>
            <h3>X:-{x}</h3>
            <h3>Y:-{y}</h3>
            <h3>X*Y:-{z}</h3>
        </>
    )
}

export default Mult;