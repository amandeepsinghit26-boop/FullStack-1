const express=require("express")
const app=express()
const noteModel=require('./models/notes.model')
const cors=require('cors')
const path=require('path')
app.use(cors())
app.use(express.json())
// frontend + backend middleware
app.use(express.static('./public'))

//POST
app.post('/api/notes',async (req,res)=>{
    const {title,desc}=req.body
    const note= await noteModel.create({title,desc})

    res.status(201).json({
        message:'note created successfully',
        note
    })
})

//GET
app.get('/api/notes',async (req,res)=>{
    const note= await noteModel.find()
    res.status(200).json({
        message:"note fetched succesfully",
        note
    })
})

//DELETE
app.delete('/api/notes/:id',async (req,res)=>{
    const id=req.params.id
const note=await noteModel.findByIdAndDelete(id)
res.status(200).json({
    message:"note deleted successfully",
    note
})
})

//PATCH
app.patch('/api/notes/:id',async (req,res)=>{
    const id=req.params.id
    const {desc}=req.body
    const note=await noteModel.findByIdAndUpdate(id,{desc})
    res.status(200).json({
        message:'note updated successfully'
    })
})

//PUT
app.put('/api/notes/:id',async(req,res)=>{
    const id=req.params.id
    const {title,desc}=req.body
    const note=await noteModel.findByIdAndUpdate(id,{title,desc})
    res.status(200).json({
        message:'note updated successfully'
    })
})
console.log(__dirname);
app.get('*name',(req,res)=>{
    res.sendFile(path.join(__dirname,"..","/public/index.html"))
})


module.exports=app