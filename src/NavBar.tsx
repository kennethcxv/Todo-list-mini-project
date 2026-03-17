import { AppBar, Toolbar, Typography } from "@mui/material"
import { Link } from "react-router-dom"

const NavBar = () => {

    return(
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" sx={{mx:10, cursor:"pointer" }}><Link to="/add-todo" style={{textDecoration:"none", color:"white"}}> Add Todo</Link></Typography>
                    <Typography variant="h6" sx={{cursor:"pointer" }}><Link to="/todo-listing" style={{textDecoration:"none", color:"white"}}>Todo Listings</Link></Typography>
                </Toolbar>
            </AppBar>
        </>
    )
}

export default NavBar