 const adminAuth = (req, res, next) => {
    console.log("In the middleware")
    const token = "xyz"
    const isAdminAuthorized = token === "xyz" ? true : false
    if (!isAdminAuthorized) {
        return res.status(403).send("You are not authorized to access this route")
    } else {
        next()
    }
}

 const userAuth = (req, res, next) => {
    console.log("In the middleware")
    const token = "xyzfdvdv"
    const isAdminAuthorized = token === "xyz" ? true : false
    if (!isAdminAuthorized) {
        return res.status(403).send("You are not authorized to access this route")
    } else {
        next()
    }
}

module.exports = {adminAuth, userAuth}