function Profile(props){
    return (
        <div>
            <h2>{props.name}</h2>
            <p>City:{props.city}</p>
            <p>Age:{props.age}</p>
        </div>
    )
}
export  default Profile;