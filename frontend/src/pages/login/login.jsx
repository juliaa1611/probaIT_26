import "./login.css"
import Authbackground from "../../components/auth_background/authbackground"
import Input from "../sing_up/input/input"
import mailImage from "../../assets/mailicon.png"
import passwordImage from "../../assets/passwordicon.png"

import { useState } from "react"


export default function Login() {

    const [remembername, setRememberName] = useState();

    return (
        <>
            <div className="login-container">
                <div className="title-wrapper">
                    <p>Bine ai revenit</p>
                    <p>influencer IT</p>
                </div>
                <div className="inputs-wrapper">
                    <Input text={'E-mail'} image={mailImage} />
                    <Input text={'Password'} image={passwordImage} />
                </div>
                <div className="button-wrapper">
                    <button>
                        Log in
                    </button>
                </div>
                <div className="text-container">
                    <div className="text-wrapper">
                        <p>Forgot password?</p>
                    </div>
                    <div className="text-wrapper">
                        <p>No account? Click here to sign up.</p>
                    </div>
                </div>
                
            </div>
            <div>
                <Authbackground />
            </div>
        </>
    );
}