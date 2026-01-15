import CreateNew from "../pages/createNewPage";


function CreateNewBttn() {
    function handleClick() {
        // Logic to navigate to the CreateNew page
        window.location.href = '/create-new'; // Adjust the URL as needed
        
    }
    return (
        <div className=" flex  justify-center items-center float-right postion-relative ">
            <button onClick={handleClick} className="p-4 border border-gray-300 rounded-md cursor-pointer bg-blue-400 flex"> <h1 className="text-white mr-2 text-xl">+</h1>Create Room</button>
        </div>
    )
}

export default CreateNewBttn;