function Card(){
    return(
        <>
            <h2>From Card Component</h2>
            <Greeting1 />
            <Greeting2 />
        </>
    )
}

export default Card;

const Greeting1 = () => <h3>Iam from arrow function Component</h3>

function Greeting2(){
    return(
        <>
        <h3>Iam a simple function component</h3>
        </>
    )
}
