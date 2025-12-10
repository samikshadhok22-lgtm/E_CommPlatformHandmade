const jwt = require('jsonwebtoken');

exports.protect = (req,res,next)=>{
    
    next();
}
