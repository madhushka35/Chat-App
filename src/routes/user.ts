// import { Router } from "express";
// import db from "../db";
// import { RowDataPacket } from "mysql2";

// const router = Router();

// router.post("/login",(req,res)=>{
// // const mobile = req.body.mobile;
// // const password = req.body.password;

// const {mobile,password} = req.body;

// db.query("SELECT * FROM user WHERE user.mobile = '"+mobile+"' AND user.password = '"+password+"'", (err, result: RowDataPacket[]) => {
//     if(!err){
//         console.log(result);
//         if(result.length == 1){
//             res.status(200).send({isSuccess: true,user: result[0]})
//         }else{
//             res.status(401).send({msg:"Invalid Credential"})
//         }
//     } else {
//         console.error(err.message); 
//         res.status(500).send(err.message);
//     }


// })
// });

// router.post("/signup",(req,res)=>{

//     const{fname,lname,mobile,password} = req.body;

//     db.query("SELECT * FROM user WHERE user.mobile='"+mobile+"'", (err, result: RowDataPacket[]) => {
//     if(!err){
//         if(result.length == 0){
//             db.query("INSERT INTO user(mobile,fname,lname,password)VALUES('"+mobile+"','"+fname+"','"+lname+"','"+password+"')",(inserErr)=>{
//                 if(!inserErr){
//                     res.status(201).send({
//                         msg:"User Registered Successfully"});
//                 }else{
//                     res.status(500).send({
//                         msg:"Error in user registration"
//                     })
//                 }
//             });

//         }else{
//             res.status(400).send({
//                 msg:"Mobile number already exists"
//             })
//         }
//     }else{
//         res.status(500).send({
//             msg:"Somthing went wrong"
//         });
//     }
//     })

// console.log(fname);
// console.log(lname);
// console.log(mobile);
// console.log(password);

// res.send("signup");
// })

// export default router;


import { Router } from "express";
import db from "../db";
import { RowDataPacket } from "mysql2";
import multer from "multer";

const router = Router();

router.post("/login",(req,res)=>{

     const {mobile,password} = req.body;

     db.query("SELECT * FROM user WHERE user.mobile = '"+mobile+"' AND user.password = '"+password+"' ", (err, result: RowDataPacket[] )=>{

        if(!err){

            if(result.length == 1){
                res.status(200).send( { user : result[0] } )
            }else{
                res.status(401).send( { msg : "Invalid Credentials"} )
            }

        }else{
            console.error(err.message);
            res.status(500).send(err.message);
        }

     } );

});

router.post("/signup",(req,res)=>{

    const {fname,lname,mobile,password} = req.body;

    db.query("SELECT * FROM user WHERE user.mobile = '"+mobile+"'", (err,result:RowDataPacket[])=>{

        if(!err){

            if(result.length === 0){
                
                db.query("INSERT INTO user (mobile,fname,lname,password) VALUES ( '"+mobile+"','"+fname+"','"+lname+"','"+password+"')",(inserErr)=>{

                    if(!inserErr){
                        res.status(201).send( {msg:"User Registed!"} );
                    }else{
                        res.status(500).send( {msg:"Error occured while registering"} );
                    }

                });

            }else{
                res.status(400).send( {msg:"Mobile number alredy exsist"} );
            }

        }else{
            res.status(500).send( {msg:"Something went wrong"} );
        }

    } );
    

})

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"public/uploads");
    },
    filename:(req,file,cb)=>{
        const uniqueName = Date.now()+"-"+file.originalname;
        cb(null,"uniqueName");
    },
});

const upload = multer({storage:storage});

const pool = db.promise();

router.post("/update", upload.single("image"),async (req,res)=>{

    const imagepath = "/upload/"+req.file?.filename;


    const {fname,lname,mobile,password} = req.body;
try{
   await pool.query("UPDATE user SET fname = ?, lname = ?, mobile = ?, password = ?, image = ? WHERE mobile = ?",
        [fname,lname,mobile,password,imagepath,mobile]);

    res.status(200).send({msg:"success",data:imagepath});

}catch(err){
    res.status(500).send(err);
}
});


export default router;