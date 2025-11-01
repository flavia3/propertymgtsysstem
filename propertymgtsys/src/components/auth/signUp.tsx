import React, { useState } from 'react'
import { Button, Form } from 'react-bootstrap';
import { MdOutlineRefresh } from 'react-icons/md';
import Typewriter from 'typewriter-effect';
// import 'style.css';


const SignUp: React.FC = () => {
  const [showOtp, setShowOtp] = useState(true)
  const [emailVal, setEmailVal] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleEmailChange = (e:any) => {
    setEmailVal(e.target.value);

    if (emailError) {
      setEmailError('')
    }
  }

  const validateEmail = () => {
    if (!emailVal.includes('@')){
      setEmailError('Wrong email format')
    } else {
      setEmailError('');
    }
  }

  const handleOtpRequest = (e: any) => {
    e.preventDefault();
    validateEmail();
    setShowOtp(true)
  }

  return (
    <>
      {showOtp?(
        <>
        
        <div>
          <Typewriter
          options={{
            strings: ['Enter your email to receive OTP'],
            autoStart: true,
            loop: true,
            cursor: '',
            delay: 50,
            deleteSpeed:0,
          }}
          />
        </div>

          <Form onSubmit={handleOtpRequest} className='otpForm'>
            <Form.Group>
              <Form.Control 
              type='email' 
              placeholder='Email: example@email.com' 
              value={emailVal}
              onChange={handleEmailChange}
              onBlur={validateEmail}
              />
              {emailError && <p style={{color: 'red', fontSize: 'small'}}>{emailError}</p> }
            </Form.Group>

            <button>
              <MdOutlineRefresh/>
              Request OTP
            </button>


          </Form>

        </>
      ):(
        <>
        
        <Form className="loginForm">
          <Form.Group>
            <Form.Control
              type='email'
              placeholder='Email: example@email.com'
              value={emailVal}
              onChange={handleEmailChange}
            />
          </Form.Group>

          <Form.Group>
            <Form.Control
              type='text'
              placeholder='OTP'
            />
          </Form.Group>
        </Form>
        </>
      )}
      
    </>
  )
}

export default SignUp;
