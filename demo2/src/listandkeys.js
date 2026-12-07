const items = ["apple", "banana", "Cherry"];

const Itemlist =() =>(
    <ul type="none">
        {
            items.map(item => (
                <li key ={item}>{item}</li>
            ))
        }
    </ul>
);

export default Itemlist;