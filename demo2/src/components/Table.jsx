const user = [
    {id:1, Name:"Abhi",Age:12},
    {id:2, Name:"shan",Age:11}
]

const Table = () => {
    return (
        <div>
            <h2>The Table For Array Of Objects</h2>
            <table border={2}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>AGE</th>
                    </tr>
                </thead>
                <tbody>
                    {user.map(person => (
                        <tr key ={person.id}>
                            <td>{person.id}</td>
                            <td>{person.Name}</td>
                            <td>{person.Age}</td>
                        </tr>

                    ))}
                </tbody>
            </table>

        </div>
    )
}

export default Table;