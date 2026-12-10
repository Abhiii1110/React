import Mult from "./mult";

function First(){
    return(
        <>
        <h2>I am in child Component</h2>
        <Add />
        <Mult />
        </>
    )
}

export default First;

function Add(){
    let a = 20;
    let b = 32;
    let c = a+b;
    return(
        <>
            
            <h2>from grandchild</h2>
            <h3>A:-{a}</h3>
            <h3>B:-{b}</h3>
            <h3>A+B:-{c}</h3>
        </>
    )
}