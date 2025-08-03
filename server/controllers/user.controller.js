// import { User } from "../models/user.model.js";
// import bcrypt from "bcryptjs" // Password Strong Banauna ko lagi we use bcrypt
// import { generateToken } from "../utils/generateToken.js";
// import { deleteMediaFromCloudinary, uploadMedia } from "../utils/cloudinary.js";

// // SignUp ko Lagi Banako Haii...
// export const register = async (req, res) => {
//     try {
//         const { name, email, password } = req.body;

//         if (!name || !email || !password) {
//             return res.status(400).json({ success: false, message: "All fields are required." })
//         }

//         const user = await User.findOne({ email }); // user already exist cha ki nai check garney
//         if (user) {
//             return res.status(400).json({ success: false, message: "User already exists with this email." })
//         }

//         // Password Strong Banauna ko lagi 
//         const hasedPassword = await bcrypt.hash(password, 10);

//         //User chaina Vaney Registration garaunu paryo
//         await User.create({ name, email, password: hasedPassword }); // Key : Value

//         return res.status(201).json({ success: true, message: "Account Created Successfully." });

//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({ success: false, message: "Failed to Register" });
//     }
// }

// //Login ko lagi Banako Haii...
// export const login = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         if (!email || !password) {
//             return res.status(400).json({ success: false, message: "All fields are required" })
//         }

//         // Yedi User ko email account vayena vane User login hudaina.
//         // So we need to check whether user is Registered or Not.
//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(400).json({ success: false, message: "Incorrect email or password" });
//         }


//         //Password Match Vayeko cha ki nai. We need to check the password
//         const isPasswordMatch = await bcrypt.compare(password, user.password); // login garney belako password ra user database ma vayeko password lai compare garcha.
//         if (!isPasswordMatch) {
//             return res.status(400).json({ success: false, message: "Incorrect email or password" });
//         }

//         // JWT ko concept aucha aba. Eg: Suppose I have login into my website and after 10 minutes, i will close and after 20 min , i will be login or logout.To check this behaviour we need JWT
//         generateToken(res, user, `Welcome Back ${user.name}`);


//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({ success: false, message: "Failed to Login" })
//     }
// }

// export const logout = async (_, res) => {
//     try {
//         return res.status(200).cookie("token", "", { maxAge: 0 }).json({
//             message: "Logged out successfully",
//             success: true
//         })
//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             success: false,
//             message: "Failed to logout"
//         })
//     }
// }

// export const getUserProfile = async (req, res) => {
//     try {
//         const userId = req.id; // This is a Middleware. It ensure that if loggedin user ho vaney req.id vitra save huncha
//         const user = await User.findById(userId).select("-password") // minus vaneko password is not needed
//         if (!user) {
//             return res.status(404).json({
//                 message: "Profile not found",
//                 success: false
//             })
//         }
//         return res.status(200).json({
//             success: true,
//             user
//         })
//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             success: false,
//             message: "Failed to load user"
//         })
//     }
// }

// export const updateProfile = async (req, res) => {
//     try {
//         const userId = req.id;
//         const { name } = req.body;
//         const profilePhoto = req.file;

//         const user = await User.findById(userId);
//         if (!user) {
//             return res.status(404).json({
//                 message: "User not found",
//                 success: false
//             })
//         }
//         // Photo Update garney bela purano photo hataunu paryo. Thats why we are going below process
//         // extract the public id of the old image from the url if it exist
//         if (user.photoUrl) {
//             const publicId = user.photoUrl.split("/").pop().split(".")[0] //extract public id
//             deleteMediaFromCloudinary(publicId);
//         }


//         // aba balla new photo upload garna milcha
//         const cloudResponse = await uploadMedia(profilePhoto.path);
//         // Destrucure gareko hai
//         const photoUrl = cloudResponse.secure_url;


//         const updateData = { name, photoUrl };
//         const updateUser = await User.findByIdAndUpdate(userId, updateData, { new: true }).select("-password")

//         return res.status(200).json({
//             success: true,
//             user: updateUser,
//             message: "Profile updated successfully."
//         })

//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             success: false,
//             message: "Failed to update profile"
//         })
//     }
// }



import {User} from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";
import { deleteMediaFromCloudinary, uploadMedia } from "../utils/cloudinary.js";

export const register = async (req,res) => {
    try {
       
        const {name, email, password} = req.body; // patel214
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"All fields are required."
            })
        }
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({
                success:false,
                message:"User already exist with this email."
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            name,
            email,
            password:hashedPassword
        });
        return res.status(201).json({
            success:true,
            message:"Account created successfully."
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to register"
        })
    }
}
export const login = async (req,res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"All fields are required."
            })
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"Incorrect email or password"
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if(!isPasswordMatch){
            return res.status(400).json({
                success:false,
                message:"Incorrect email or password"
            });
        }
        generateToken(res, user, `Welcome back ${user.name}`);

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to login"
        })
    }
}
export const logout = async (_,res) => {
    try {
        return res.status(200).cookie("token", "", {maxAge:0}).json({
            message:"Logged out successfully.",
            success:true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to logout"
        }) 
    }
}
export const getUserProfile = async (req,res) => {
    try {
        const userId = req.id;
        const user = await User.findById(userId).select("-password").populate("enrolledCourses");
        if(!user){
            return res.status(404).json({
                message:"Profile not found",
                success:false
            })
        }
        return res.status(200).json({
            success:true,
            user
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to load user"
        })
    }
}
export const updateProfile = async (req,res) => {
    try {
        const userId = req.id;
        const {name} = req.body;
        const profilePhoto = req.file;

        const user = await User.findById(userId);
        if(!user){
            return res.status(404).json({
                message:"User not found",
                success:false
            }) 
        }
        // extract public id of the old image from the url is it exists;
        if(user.photoUrl){
            const publicId = user.photoUrl.split("/").pop().split(".")[0]; // extract public id
            deleteMediaFromCloudinary(publicId);
        }

        // upload new photo
        const cloudResponse = await uploadMedia(profilePhoto.path);
        const photoUrl = cloudResponse.secure_url;

        const updatedData = {name, photoUrl};
        const updatedUser = await User.findByIdAndUpdate(userId, updatedData, {new:true}).select("-password");

        return res.status(200).json({
            success:true,
            user:updatedUser,
            message:"Profile updated successfully."
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to update profile"
        })
    }
}