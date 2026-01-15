
function User(){
    return(
        <div className="p-5 bg-blue-200 text-blue-600 rounded-md mt-5 w-1/4 flex justify-between gap-3">
            <div>
                <h2>Current User</h2>
                <p>Email ID:</p>
                <p>Location:</p>

            </div>
            <img className="w-16 h-16 rounded-full bg-blue" src="https://via.placeholder.com/150" alt="User Avatar "/>
        </div>
    )
}

export default User;