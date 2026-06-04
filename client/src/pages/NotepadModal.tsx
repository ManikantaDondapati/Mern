import { useEffect, useState } from "react";

const NotePadModalPopup = ({ CloseModalpopup, AddData, editData, editNoteOpen, editNote }:any)=>{
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const SubmitData = (e:any)=>{
        e.preventDefault();
        if(editNoteOpen && editNote){
            editData(editNote._id, title, description);
        }else{
            AddData(title, description);
            window.location.reload();
        }
        CloseModalpopup();
    }
    useEffect(()=>{
        if(editNoteOpen){
            setTitle(editNote.title);
            setDescription(editNote.description);
        }
    },[editNote, editNoteOpen]);

    return (
        <>
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-8 rounded">
                <h2 className="text-xl font-bold mb-4">{editNoteOpen? "Edit Note" : "Notepad Modal"}</h2>
                <form onSubmit={SubmitData}>
                    <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" className="border p-2 w-full mb-4"/>
                    <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Description" className="border p-2 w-full mb-4"></textarea>
                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">{editNoteOpen? "Update Note" : "Save Note"}</button>
                </form>
                <button className="mt-4 text-red-500" onClick={CloseModalpopup}>Cancel</button>
            </div>
        </div>
        </>
    );
}
export default NotePadModalPopup;