import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import NotePadModalPopup from "./NotepadModal";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

interface Note {
    title: string;
    description: string;
    _id?: string;
}

const Homepage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [fetchNotData, setFetchNotedata] = useState<Note[]>([]);
    const [editNote, setEditNote] = useState<Note | null>(null);
    const [editNoteOpen, setEditNoteOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
    const [userName, setUserName] = useState<string>("");

    const navigate = useNavigate();
    const ModalPopupData = () => {
        setIsModalOpen(true);
    }

    const CloseModalpopup = () => {
        setIsModalOpen(false);
        setEditNoteOpen(false);
        setEditNote(null);
    }

    const AddData = async (title: string, description: string) => {
        try {
            const res = await axios.post("http://localhost:5000/api/data/add", {
                title,
                description
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            if (res.data.token) {
                fetchData();
                navigate('/');
                CloseModalpopup();
            }
        } catch (err) {
            console.error("Error adding note:", err);
        }
    }

    const EditData = async (id: string, title: string, description: string) => {
        try {
            const res = await axios.put(`http://localhost:5000/api/data/add/${id}`, {
                title,
                description
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            if (res.data.success) {
                fetchData();
                CloseModalpopup();
            }
        } catch (err) {
            console.error("Error editing note:", err);
        }
    };

    const DeleteData = async (id: string) => {
        try {
            const res = await axios.delete(`http://localhost:5000/api/data/add/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            if (res.data.success) {
                fetchData();
            }
        } catch (err) {
            console.error("Error deleting note:", err);
        }
    }

    useEffect(() => {
        fetchData()
    }, [userName]);

    useEffect(()=>{
        setFilteredNotes(
            fetchNotData.filter((note)=> note.title.toLowerCase().includes(query.toLowerCase()) || note.description.toLowerCase().includes(query.toLowerCase()))
        )
    },[query, fetchNotData]);

    const fetchData = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/data/add", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            setFetchNotedata(response.data.notes);
            setUserName(response.data.user.name);
        } catch (error) {
            console.error("Error fetching notes:", error);
        }
    }

    const editNoteData = (note: Note) => {
        setEditNote(note);
        setIsModalOpen(true);
        setEditNoteOpen(true);
    }


    const BetweenRange = (arrayOfRange: number[], k: number)=>{
        if(k>=arrayOfRange[0] && k<=arrayOfRange[1]){
            return console.log("yes")
        }else{
            return console.log("no")
        }
    }
    let arrayOfRange = [2000,5000];
    let k=50001;
    BetweenRange(arrayOfRange,k);

    let a = [1,2,3,4,5];
    console.log("initial a",a);
a.splice(1,2);        // returns [2,3]; a -> [1,4,5]
    console.log("first a",a);

a.splice(1,0,'x','y')// inserts: a -> [1,'x','y',4,5]; returns []
    console.log("second a",a);

a.splice(-1,1,'z')   // replaces last element: a -> [1,'x','y',4,'z']
    console.log("third a",a);

    let b = [10,20,30,40,50];
    b.splice(3,2)
    console.log("b after splice", b);


    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar setQuery={setQuery} query={query} userName={userName} />
            <div>
                <h1 className="text-3xl font-bold text-center mt-8">Welcome to the Note App</h1>
                <div className="px-8 pt-4 grid grid-cols-1 md:grid-cols-3">
                    {
                        filteredNotes && filteredNotes.map((note) => {
                            return (
                                <>
                                    <div key={note._id} className="bg-white p-4 m-4 rounded shadow">
                                        <h2 className="text-xl font-bold">{note.title}</h2>
                                        <p>{note.description}</p>
                                        <div className="flex justify-end mt-2">
                                            <button className="text-blue-500 mr-2">
                                                <FaEdit onClick={() => editNoteData(note)} />
                                            </button>
                                            <button className="text-red-500">
                                                <FaTrash onClick={()=>{note._id && DeleteData(note._id)}}/>
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )
                        })
                    }
                </div>
            </div>
             { userName && <button className="fixed right-4 bottom-4 bg-teal-400 text-white font-bold p-4 rounded-full" onClick={ModalPopupData}>+</button>}
            {isModalOpen && (<NotePadModalPopup CloseModalpopup={CloseModalpopup} AddData={AddData} editData={EditData} editNoteOpen={editNoteOpen} editNote={editNote} />)}
        </div>
    )
}
export default Homepage;
