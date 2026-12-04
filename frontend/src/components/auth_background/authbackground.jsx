import "./authbackground.css"
import Gang from "../../assets/gang.png"
import Turtle from "../../assets/turtle.png"
import Selfie from "../../assets/phone.png"

export default function Authbackground() {
    return (
        <div className="auth-bg">
            <img src = {Gang} className="gang"/>
            <img src = {Turtle} className="turtle"/>
            <img src = {Selfie} className="selfie"/>
        </div>
    );
}