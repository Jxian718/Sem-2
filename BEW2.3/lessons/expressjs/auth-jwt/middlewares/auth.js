const jwt = require(`jsonwebtoken`);
const User = require(`../models/User`);

module.exports = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1]; //Check on Postman, under Request-> Headers, there should be hidden headerrs.
                                                           //You should be able to see that one of them is called 'Arthorization'.
                                                           //It has a value of 'Beare <your_token>',with the space in between.
                                                           //The code above is to access the authorization field iin the request headers
                                                           //And then split the value of the string into 2 parts -> Beare and <your_token>
                                                           //It's split using the space in between them, so [0] is "Bearer", and [1] is your token 

    const decoded = jwt.verify(token, process.env.JWT_SECRET);//We use jwt.verify to decode our token
                                                              //You must supplement the JWT_SECRet, to make sure that this token did come from the same application.
                                                              //Basically, you have to make sure this token came from you, and not from somebody else
                                                        
    const user = await User.findById(decoded.userId);//Inside your decoded variable, you have userId inside, so you can use that to identify your User by calling
                                                     //Mongoose to get the data from MongoDB, match by user's ID. 
    if (!user) {
      throw new Error("No user found");
    }
    req.user = user;// Append the user object into your request -> so that it can be used in the 'next()' function
    console.log(user);
    next();
  } catch (err) {
    res.status(401).json({ error: "Not authorized" });
  }
};
