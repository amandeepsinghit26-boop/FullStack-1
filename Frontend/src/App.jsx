import React,{useState,useEffect} from 'react'
import axios from 'axios'
const App = () => {
  const [notes, setNotes] = useState([])
  const [editId, seteditId] = useState(null)
  const [editTitle, seteditTitle] = useState("")
  const [editDesc, seteditDesc] = useState("")
  async function fetchNotes() {
    const res =await axios.get('http://localhost:3000/api/notes')
    setNotes(res.data.note)
  }
  useEffect(() => {
    fetchNotes()
  }, [])
  
  async function handleSubmit(e) {
    e.preventDefault()
const {title,desc}=e.target.elements
const res=await axios.post('http://localhost:3000/api/notes',{
  title: title.value,
  desc: desc.value
})
fetchNotes()
title.value=''
desc.value=''

  }
  async function handleDelete(id) {
    
   await axios.delete("http://localhost:3000/api/notes/"+id)
   fetchNotes()
  }
  async function handleUpdate(id) {
  await axios.put("http://localhost:3000/api/notes/"+id,{
      title: editTitle,
      desc: editDesc
    })
    seteditId(null)
    fetchNotes()
  }
  return (
    <>
    <form className='create-form-note' onSubmit={handleSubmit}>
      <input type="text" name='title' placeholder='Enter a title...' />
      <input type="text" name='desc' placeholder='Enter a desc....' />
      <button>Create Note</button>
    </form>
      <div className="notes">
        {notes.map(item=>{
          return (
            <div key={item._id} className="note">
            {
              editId===item._id ?(
                <>
                <input type="text" value={editTitle}
                onChange={(e)=>seteditTitle(e.target.value)} />
                <input type="text" value={editDesc}
                onChange={(e)=>seteditDesc(e.target.value)} />
                <button className='delete' onClick={()=>{handleUpdate(item._id)}}>Save</button>
                </>
              ):(
                <>
                <h1>{item.title}</h1>
                <p>{item.desc}</p>
                </>
              )
            }
              <div className="buttons">
  <button className="delete" onClick={()=>{
    handleDelete(item._id)
  }}>Delete</button>
  <button className='update delete' onClick={()=>{
    seteditId(item._id)
    seteditTitle(item.title)
    seteditDesc(item.desc)
  }}>Update</button>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default App
