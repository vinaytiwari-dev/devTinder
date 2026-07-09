const adminAuth = (req, res, next) => {
    console.log("Auth is getting checked!!")
    // Logic of checking if the request is authorized
    const token = 'xyz';
    const isAdminAuthorized = token === 'xyz'; // This is just a dummy check for demonstration
    
    if (!isAdminAuthorized) {
        // If not authorized, send a 403 Forbidden response
        res.status(401).send( "You are not authorized to access this data.");
    } else {
        // If authorized, proceed to the next middleware or route handler
        next();
    }
}

const userAuth = (req, res, next) => {
    console.log("User is getting checked!!")
    // Logic of checking if the request is authorized
    const token = 'xyz';
    const isAdminAuthorized = token === 'xyz'; // This is just a dummy check for demonstration
    
    if (!isAdminAuthorized) {
        // If not authorized, send a 403 Forbidden response
        res.status(401).send( "You are not authorized to access this data.");
    } else {
        // If authorized, proceed to the next middleware or route handler
        next();
    }
}

module.exports = { adminAuth, userAuth };