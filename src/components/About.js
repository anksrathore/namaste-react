import User from "./user";
import UserClass from "./Userclass";

const About = () => {
    return (
        <div className="about">
            <h1>This is Food Website App</h1>
            <User name={"AnksUser"} location={"Pune"} />

            <UserClass name={"Ankit Class"} location={"Bhopal"}/>
        </div>
    )
 
}


export default About;