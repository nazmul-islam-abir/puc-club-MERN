import express from 'express';
import bcrypt from 'bcrypt';
import User from "../model/user.js";


const router = express.Router();

router.post ("\register" , async(req , res)=>{

    try{
        const {firstName , lastName , email , password} = req.body;
        const existUser = await User.findOne({email});
        if(existUser) 
            return res.status(400).json({msg:"Email Same"});

        const hashedPass = await bcrypt.hash(password , 10 );
        const newUser = new User({
            firstName,
            lastName,
            email,
            password : hashedPass,
        });

        await newUser.save();
        res.status(200).json({msg:'new register hoise '});
    }catch(err){
        res.status(500).json({ msg: "Server error", error: err.message });


    }
});



router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    res.json({ msg: "Login successful", user: { id: user._id, email: user.email } });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

export default router;
