
import React from "react";

function UserProfileCard({name,email,age})
{
    return(
        <div className="profile-card">
            <h3>{name}</h3>
            <p>Email: {email}</p>
            <p>Age: {age}</p>
        </div>
    )
}

export default UserProfileCard;