import jwt from "jsonwebtoken";
const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        success: false,
        meesage: "User Is Not Authenticated",
      });
    }
    const decode = await jwt.verify(token, process.env.SECRET_KEY);
    // console.log(decode)
    if (!decode) {
      return res.status(401).json({
        success: false,
        meesage: "Invalid Token",
      });
    }
    req._id = decode.userId;
    next();
  } catch (error) {
    console.log(error);
  }
};
export default isAuthenticated;
