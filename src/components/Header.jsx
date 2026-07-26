// This child component has received a prop from its parent: App.jsx
function Header(props){

    // console.log(props);  // props is an object
    const appName = "ChopChop Restaurant"

    const rowStyle = {
        backgroundColor: "#2d545e",
        padding: "50px 10px",
        color: "white",
        textAlign: "center"
    }

    return (
        <div className="row"  style={rowStyle}>
            <div className="col-md-12 py-5">
                <h1>{ appName }</h1>
                <p className="slogan">A place to kill your hunger...</p>
                <p>Visits: <strong>{props.xyz}</strong></p>
            </div>
        </div>
    )
}

export default Header