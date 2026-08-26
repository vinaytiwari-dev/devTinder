const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect(
        "mongodb+srv://namastedev:0zNA4aX4VzDwHoED@namastenode.ajxnfqz.mongodb.net/devTinder"
    );
};

module.exports = connectDB;

// connectDB()
//     .then(() => {
//         console.log('Database connection established successfully');
//     })
//     .catch((err) => {
//         console.error("Database cannot be connected!!", err);
//     }); 
