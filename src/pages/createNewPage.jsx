
function CreateNew() {

    return (
        <form className="ml-10 mt-10 flex flex-col gap-4">
            <label className="text-white text-lg">Room Name:</label>
            <input type="text" className="p-2 rounded-md border border-gray-300"/>
            <label className="text-white text-lg">Description:</label>
            <textarea className="p-2 rounded-md border border-gray-300"/>
            <button type="submit" className="p-4 border border-gray-300 rounded-md cursor-pointer bg-blue-400 text-white mt-4">Create Room</button>
        </form>
    )
}

export default CreateNew;