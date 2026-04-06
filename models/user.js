const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { createTokenForUser } = require('../services/authentication');

const userSchema = new mongoose.Schema({
    FullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true

    },
    profileImageURL: {
        type: String,
        default:"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
    },
    role: {
        type: String,
        enum: ['ADMIN', 'USER'],   //Enum is used to restrict the value of role to either 'ADMIN' or 'USER' ,ITS LIKE ARRAY
        default: 'USER'
    }

}, { timestamps: true });

userSchema.pre('save', async function () {
    console.log("🔥 Pre-save running...");

    if (!this.isModified('password')) {
        return;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);

    console.log("✅ Hashed password:", this.password);
});


// userSchema.pre() is a middleware (hook) function that runs BEFORE a specific event happens on a schema.



userSchema.static("matchPasswordANdGenerateToken", async function (email, password) {
    const user = await this.findOne({ email });
    if (!user) throw new Error("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Incorrect password");
    // return {...user, password: undefined}  //This line returns a new object that contains all the properties of the user object except for the password property, which is set to undefined. This is done to prevent the hashed password from being exposed when the user data is returned, enhancing security by not including sensitive information in the response.;

    const token = createTokenForUser(user);
    return token;
});

const User = mongoose.model('user', userSchema);

module.exports = User;
