import express from "express";
import cors from "cors";
import multer from "multer";

const app = express();

app.use(cors());

const upload = multer();

app.post("/generate",
upload.fields([
  {name:"image"},
  {name:"video"}
]),
async(req,res)=>{

  try{

    // SIMULASI HASIL VIDEO
    // GANTI DENGAN API KLING

    res.json({
      video:"https://samplelib.com/lib/preview/mp4/sample-5s.mp4"
    });

  }catch(err){

    res.json({
      error:true
    });

  }

});

app.listen(3000,()=>{
  console.log("Server running");
});