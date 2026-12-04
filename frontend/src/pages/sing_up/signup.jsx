import "./signup.css"
import Authbackground from "../../components/auth_background/authbackground.jsx"
import Input from "./input/input.jsx"
import nameImage from "../../assets/fullnameicon.png"
import phoneImage from "../../assets/phoneicon.png"
import mailImage from "../../assets/mailicon.png"
import passwordImage from "../../assets/passwordicon.png"

import { useState } from "react"

export default function SignUpPage () {

    const [remembername, setRememberName] = useState();

    return (
    <div className="signup-container">
        <div className="title-wrapper">
            <p>Pregatit sa devii influencer IT?</p>
        </div>
        <div className="inputs-wrapper">
            <Input text={'Full name'} image={nameImage}/>
            <Input text={'Telepohone'} image={phoneImage}/>
            <Input text={'E-mail'} image={mailImage}/>
            <Input text={'Password'} image={passwordImage}/>
            <Input text={'Confirm password'} image={passwordImage}/>
        </div>
        <div className="button-wrapper">
            <button>
                Sign up
            </button>
        </div>
        <div>
            <Authbackground/>
        </div>
    </div>
    )
}       